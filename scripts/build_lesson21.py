"""Posljedice griješenja: štampane str. 80–84, provjereno prema PDF-u."""
import json, re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DEST = ROOT / 'development-v2' if (ROOT / 'development-v2').exists() else ROOT

ROWS = '''80|Uvodni govor|Na koju zabludu o smrti upozorava početak govora?|Ponašamo se kao da je smrt propisana drugima, a ne nama.|Smrt se odnosi samo na one koji nemaju potomke.|Sjećanje na smrt zabranjuje pošten rad.|Naslijeđena imovina omogućava vječan život.
80|Uvodni govor|Koji postupci pripadaju opisu čovjeka kojem govor kaže „Blago onome”?|Pošten rad, primjena znanja, dijeljenje viška i izbjegavanje ispraznog govora.|Sticanje znanja bez primjene i čuvanje svakog viška za sebe.|Uljepšavanje samo spoljašnjosti i zanemarivanje unutrašnjosti.|Dijeljenje imovine uz ponižavanje onoga ko je prima.
80|Uvodni govor|Šta govor povezuje s davanjem prednosti ahiretu nad dunjalukom?|Poboljšanje stanja na dunjaluku i bogatstvo u srcu.|Stalni osjećaj da čovjeku nešto nedostaje.|Oslobađanje od obaveze poštenog rada.|Prednost porijekla nad vlastitim djelima.
81|Uvodni govor|Koji zaključak povezuje kraj govora s pripremom za smrt?|Pokajanje i dobra djela ne treba odgađati; porijeklo ne nadoknađuje loša djela.|Pokajanje treba ostaviti za vrijeme poslije smrti.|Ugled porodice uvijek nadoknađuje loša djela.|Dovoljno je naslijediti imovinu dobrih ljudi.
81|Sura El-Kari‘a|O kojem događaju govori sura El-Kari‘a?|O Smaku svijeta i ishodu čovjekovih djela.|O izlasku iz Egipta.|O sklapanju ugovora među trgovcima.|O pravilima raspodjele nasljedstva.
81|Sura El-Kari‘a|S čime su u suri upoređeni ljudi toga dana?|S raštrkanim leptirima.|S iščupanom šarenom vunom.|S uređenim redovima stabala.|S nepomičnim stijenama.
81|Sura El-Kari‘a|Koja slika u suri opisuje planine?|Šarena vuna iščupana.|Leptiri raštrkani.|Brodovi na mirnom moru.|Vrtovi puni plodova.
81|Sura El-Kari‘a|Šta slijedi onome čija djela budu teška?|Živjet će u ugodnu životu.|Boravište će mu biti bezdan.|Njegova djela neće biti razmatrana.|Vratit će se na dunjaluk radi novog pokušaja.
81|Sura El-Kari‘a|Kako sura objašnjava bezdan onome čija djela budu lahka?|Kao vatru užarenu.|Kao ugodan život.|Kao privremeni boravak u dunjalučkom domu.|Kao mjesto gdje se poništava odgovornost.
81|Proširi znanje|Na šta upozoravaju ajeti Fatir, 5–6?|Da nas dunjalučki život ne zaslijepi i da šejtana smatramo neprijateljem.|Da se dunjalučka korist uvijek pretpostavi ahiretu.|Da šejtan poziva ljude u vatru čineći im dobra djela.|Da Allahova prijetnja nema veze s odgovornošću.
81|Proširi znanje|Kako lekcija objašnjava svrhu Allahovih naredbi i zabrana?|Naredbe donose korist, a zabrane štite od štete, iz ljubavi i milosti prema ljudima.|Zabrane postoje samo da otežaju ljudima život.|Naredbe koriste samo drugim ljudima, nikada izvršiocu.|Zabrane uklanjaju čovjekovu mogućnost izbora.
81|Proširi znanje|Koji niz opisuje posljedice grijeha navedene u lekciji?|Opterećeno srce, zaprljana duša, zatamnjen um i umanjen ugled i rasuđivanje.|Smireno srce, čistija duša i bolje rasuđivanje.|Promjena ugleda bez ikakvog utjecaja na srce.|Posljedice samo na ahiretu, nikada na dunjaluku.
82|Lijepo je znati i ovo|Ko izriče pouku o sjaju lica i svjetlosti srca?|Abdullah ibn Abbas, r.a.|Hazreti Omer u razgovoru s putnicima.|Rabin u rubrici o drugim religijama.|Neimenovani kršćanski teolog.
82|Lijepo je znati i ovo|Koji par odgovara pouci Ibn Abbasa?|Dobro djelo: snaga tijela i ljubav stvorenja; loše djelo: slabost i mržnja u srcima.|Dobro djelo: tmina u srcu; loše djelo: sjaj lica.|Dobro i loše djelo imaju iste posljedice za srce.|Dobro djelo uskraćuje opskrbu, a loše je povećava.
82|Učimo dovu|Šta se moli u prvoj rečenici dove?|Čist život, lijepa smrt i povratak na ahiret bez sramoćenja i poniženja.|Dug život bez odgovornosti za učinjeno.|Samo ugled među ljudima na dunjaluku.|Prilika za pokajanje tek nakon smrti.
82|Učimo dovu|Šta treba biti utočište kada grijesi dovedu do beznađa?|Lijepo mišljenje o Allahu.|Skrivanje iza porijekla.|Okrivljavanje drugih za vlastita djela.|Odustajanje od dove.
82|Učimo dovu|Koja je želja u dovi veća od pokrivanja sramota na dunjaluku?|Da Allah pokrije sramote i grijehe i na ahiretu.|Da ljudi saznaju sve tuđe grijehe.|Da se odgovornost prenese na druge.|Da se zaboravi potreba za pokajanjem.
82|Učimo dovu|Pred kim se u dovi moli da čovjek ne bude osramoćen na Sudnjem danu?|Pred svim ljudima.|Samo pred određenom skupinom s dunjaluka.|Samo pred svojim potomcima.|Samo pred stanovnicima svoga grada.
82|Učimo dovu|Koju nesaglasnost završetak dove traži da izbjegnemo?|Da jezicima dozivamo Allaha, a srcima bježimo od Njega.|Da dovimo jezikom i budemo iskreni srcem.|Da priznajemo grijehe i tražimo oprost.|Da zahvaljujemo za pokrivene sramote.
82|Učimo dovu|Koji postupak najbolje primjenjuje završnu poruku dove?|Uskladiti izgovorenu molbu s iskrenim obraćanjem srcem.|Ponavljati riječi bez preispitivanja odnosa prema Allahu.|Tražiti oprost samo radi pohvale prisutnih.|Smatrati izgovorene riječi zamjenom za svaku odgovornost.
82|Tabela · ajeti|Šta ajet 7:96 povezuje s vjerovanjem i klonjenjem grijeha stanovnika sela i gradova?|Blagoslove s neba i iz zemlje.|Zaboravljanje samih sebe.|Prekrivanje srca učinjenim djelima.|Boravište u bezdanu.
82|Tabela · ajeti|Koja posljedica zaboravljanja Allaha stoji u ajetu 59:19?|Allah učini da ljudi sami sebe zaborave.|Ljudi automatski postanu čestiti.|Njihova djela prestanu imati posljedice.|Njihove se greške pripisuju porijeklu.
82|Tabela · ajeti|Koja cjelovita poruka odgovara ajetu 42:30 iz tabele?|Bijeda je povezana s učinjenim grijesima, a Allah mnoge grijehe i oprosti.|Svaka nevolja dokazuje da Allah nikada ne oprašta.|Ajet govori samo o tuđim, a ne vlastitim djelima.|Ajet obećava da grijeh uvijek povećava ugled.
82|Tabela · ajeti|Šta je, prema ajetu 83:14, prekrilo srca?|Ono što su ljudi radili.|Sjećanje na Allaha.|Iskreno pokajanje.|Dobra djela drugih ljudi.
82|Tabela · ajeti|Koji ishod razlikuju ajeti 82:13–14?|Čestiti će u Džennet, a grješnici u Džehennem.|Čestiti i grješnici imaju jednak ishod bez obzira na djela.|Porijeklo određuje ishod umjesto djela.|Obje skupine vraćaju se na dunjaluk.
82|Tabela · hadisi|Kako navedeni hadis razlikuje tajni grijeh od javnog koji se ne sprečava?|Tajni šteti počiniocu, a javni koji se ne sprečava škodi cijelom društvu.|Javni grijeh šteti samo počiniocu, a tajni cijelom društvu.|Javni grijeh nema posljedica ako je poznat svima.|Tajni grijeh prestaje biti grijeh zato što je skriven.
82|Tabela · hadisi|Na koje vrijeme posljedice zla upozorava hadis „Ko učini neko zlo…”?|Na kaznu za to zlo još na ovome svijetu.|Isključivo na vrijeme prije učinjenog djela.|Samo na posljedice koje snose preci.|Na odsustvo odgovornosti tokom života.
82|Tabela · hadisi|Na šta upozorava hadis o sramoćenju brata zbog grijeha?|Da onaj ko sramoti i predbacuje može sam učiniti taj grijeh prije smrti.|Da predbacivanje garantira vlastitu bezgrješnost.|Da se čovjek popravlja jedino javnim ponižavanjem.|Da je tuđi grijeh opravdanje za vlastito zlo.
82|Tabela · hadisi|S kojom posljedicom tabela povezuje zinaluk (blud)?|Sa siromaštvom.|Sa svjetlošću srca.|S povećanjem dobrih djela.|S oslobađanjem od odgovornosti.
82|Tabela · hadisi|Kako hadis opisuje djelovanje zlobe i zavisti?|Jedu dobra djela kao što vatra jede drva.|Čuvaju dobra djela kao što zid čuva kuću.|Povećavaju opskrbu kao što kiša natapa zemlju.|Uklanjaju tuđe grijehe bez pokajanja.
83|Pamti i primijeni|Koja je poruka hadisa „kako uzajmiš tako će ti se vratiti”?|Dobro djelo neće propasti, grijeh neće biti zaboravljen i slijedi odgovornost prema zasluzi.|Dobra djela se gube, a grijesi uvijek zaboravljaju.|Posljedice djela zavise isključivo od porijekla.|Čovjek može izbjeći svaku posljedicu prikrivanjem djela.
83|Pamti i primijeni|Kako hadis povezuje uznemiravanje muslimana s Poslanikom i Allahom?|Uznemiravanje muslimana opisuje kao uznemiravanje Poslanika, a time i Allaha.|Uznemiravanje je važno samo ako ga ljudi javno osude.|Uznemiravanje drugih može nadoknaditi lijepo porijeklo.|Uznemiravanje je dopušteno ako se čini u svađi.
83|Pamti i primijeni|Šta znači poruka „Vi ste Allahovi svjedoci na Zemlji” u navedenom hadisu?|Ljudi svjedoče o nečijim dobrim ili lošim postupcima.|Čovjek samostalno raspolaže konačnom Božijom presudom.|Pohvala opravdava svako ranije nasilje.|Svjedočenje se odnosi samo na materijalnu imovinu.
83|Pamti i primijeni|Do kada hadis upozorava na Allahovu mržnju prema onome ko nasiljem pomaže u svađi?|Dok se ne okani takvog postupanja.|Dok njegova strana ne pobijedi.|Dok ne stekne ugled među ljudima.|Dok ne pronađe opravdanje u tuđem ponašanju.
83|Pamti i primijeni|S kakvom posljedicom hadis povezuje nasilno uzimanje komada zemlje?|Susretom s Allahom Koji će biti srdit na počinioca.|Sigurnom nagradom zbog proširenja imetka.|Oprostom bez napuštanja nepravde.|Posljedicom koja se odnosi samo na oštećenog.
83|Pamti i primijeni|Koje ponašanje opisuje hadis o oholosti?|Smatranje i zamišljanje sebe velikim te oholost u hodu.|Poniznost uz pošten rad.|Samopouzdanje praćeno poštovanjem drugih.|Primjenu stečenog znanja u pomaganju drugima.
83|Pamti i primijeni|Koga štiti upozorenje o nepravednom osumnjičavanju u ovom hadisu?|Zaštićenog nemuslimana.|Samo čovjeka iz vlastite porodice.|Samo bogatog i uglednog čovjeka.|Samo onoga ko pripada istoj vjeri.
83|Pamti i primijeni|S čim hadis poredi napuštanje brata i negovorenje s njim godinu dana?|S grijehom kao da ga je ubio.|S kratkim odmorom od razgovora bez posljedica.|S dobrim djelom radi čuvanja ugleda.|S obavezom koja zamjenjuje praštanje.
83|Pamti i primijeni|Koji niz odgovara posljednjem hadisu u rubrici?|Biti milostiv, opraštati drugome i prihvatati njegovo pokajanje.|Tražiti milost, ali je uskraćivati drugome.|Očekivati oprost, ali nikome ne praštati.|Prihvatati samo vlastito, a odbijati tuđe pokajanje.
83|Saznajmo o drugima|Kako rubrika predstavlja crkveno naučavanje o paklu?|Potvrđuje njegovo postojanje i vječnost.|Predstavlja ga kao privremeni boravak do dvanaest mjeseci.|Izjednačava ga s dunjalučkim zatvorom.|Opisuje ga kao mjesto bez ikakvih posljedica grijeha.
83|Saznajmo o drugima|Šta je čistilište u katolicizmu prema rubrici?|Mjesto čišćenja za one koji su zavrijedili spas, ali nisu okajali grijehe.|Vječna kazna bez mogućnosti spasa.|Drugi naziv za mesijansko doba.|Naziv za svako mjesto bogoslužja.
83|Saznajmo o drugima|Kako rubrika razlikuje pakao od čistilišta?|Pakao prikazuje kao vječnu kaznu bez šanse za iskupljenje i spas.|Pakao opisuje kao obavezno kraći boravak od čistilišta.|Čistilište opisuje kao konačno uništenje duše.|Ne navodi nikakvu razliku između ta dva pojma.
83|Saznajmo o drugima|U kojoj se literaturi, prema tekstu, spominje Gehenna?|U rabinskoj literaturi.|U tabeli hadisa na stranici 82.|U suri El-Kari‘a pod tim imenom.|U završnom dijelu dove.
83|Saznajmo o drugima|Kako rubrika opisuje značenje Gehenne u judaizmu?|Više kao čistilište gdje se osobi sudi prema djelima, a ne kao istoznačnicu pakla.|Kao pojam koji uvijek ima isto značenje kao kršćanski pakao.|Kao ime jevrejskog svećenika.|Kao naziv za spasitelja i pomazanika.
83|Saznajmo o drugima|Koliko najduže traje boravak u Gehenni prema većinskom shvatanju navedenom u rubrici?|Dvanaest mjeseci.|Dvanaest dana.|Sedam godina.|Zauvijek bez izuzetka.
83|Saznajmo o drugima|Koji opis Božije presude prenosi završetak rubrike?|U mesijansko doba dobri i pokajnici spasit će se za vječni život, a duše krajnje zlih bit će uništene.|Svi umrli odmah se vraćaju na dunjaluk.|Svi imaju isti ishod bez obzira na djela i pokajanje.|Presuda zavisi samo od dužine zemaljskog života.
84|Nauči nove pojmove|Ko je teolog prema pojmovniku?|Stručnjak u oblasti nekog vjerskog učenja.|Isključivo židovski svećenik.|Spasitelj, kralj, pomazanik.|Osoba koja procjenjuje samo materijalnu imovinu.
84|Nauči nove pojmove|Ko je rabin prema pojmovniku?|Židovski svećenik, učenjak.|Naziv za katoličko čistilište.|Spasitelj, kralj, pomazanik.|Naziv za vjersku knjigu.
84|Nauči nove pojmove|Šta znači Mesija prema pojmovniku?|Spasitelj, kralj, pomazanik.|Stručnjak u oblasti svakog naučnog učenja.|Židovski svećenik, učenjak.|Mjesto čišćenja od grijeha.
84|Odaberi zadaću|Koja tema sastava je ponuđena na kraju lekcije?|Mudrost je živjeti unutar granica.|Vrijednost čovjeka određuje njegovo porijeklo.|Zavist je put do trajnog uspjeha.|Pokajanje treba odgoditi za poslije smrti.'''

questions=[]
for line in ROWS.splitlines():
    page,section,q,a,*wrong=line.split('|');i=len(questions);correct=(i*3+1)%4;opts=wrong[:];opts.insert(correct,a)
    questions.append(dict(id=f'posljedice-grijesenja-q{i+1:03}',q=q,opts=opts,correct=correct,ex=f'Prema rubrici „{section}” (str. {page}): {a}',page=int(page),section=section,afterIntro=section!='Uvodni govor'))
assert len(questions)==50

exercises=[]
def add(title,kind,page,text,words):
    i=len(exercises)+1
    exercises.append(dict(id=f'posljedice-grijesenja-s{i:03}',clozeId=f'posljedice-grijesenja-d{i:03}',title=title,kind=kind,source=f'Udžbenik, str. {page}',parts=text.split(),clozeWords=words.split()))

add('Pokajanje prije smrti','Odlomak uvodnog govora',80,'Tako mi Allaha, u Čijoj je moći Muhammedov život, poslije smrti nema pokajanja, poslije dunjaluka nema staništa osim Dženneta ili Džehennema.','moći život smrti pokajanja dunjaluka staništa Dženneta Džehennema')
add('Djela i porijeklo','Odlomak uvodnog govora','80–81','Koga unazade njegova loša djela ne može ga unaprijediti njegovo porijeklo.','unazade loša djela unaprijediti porijeklo')
add('Nagrada za dobro','Odlomak uvodnog govora',80,'Ko učini neko dobro, bio on musliman ili nemusliman, Allah će ga nagraditi na ovome ili na onome svijetu.','dobro musliman nemusliman nagraditi ovome onome svijetu')
sura=['U ime Allaha, Milostivog, Samilosnog! Smak svijeta! Šta je Smak svijeta? i šta ti znaš o Smaku svijeta? Toga dana će ljudi biti kao leptiri raštrkani, a planine kao šarena vuna iščupana.','Onaj u koga njegova djela budu teška - u ugodnu životu će živjeti,','a onaj u koga njegova djela budu lahka - boravište će mu bezdan biti. A znaš li ti šta će to biti? - Vatra užarena!']
add('Sura El-Kari‘a · cijeli prijevod','Sura',81,' '.join(sura),'Milostivog Samilosnog Smak svijeta ljudi leptiri raštrkani planine vuna iščupana teška ugodnu lahka bezdan užarena')
for i,(part,words) in enumerate(zip(sura,['Smak svijeta ljudi leptiri raštrkani planine šarena vuna iščupana','djela teška ugodnu životu živjeti','djela lahka boravište bezdan Vatra užarena'])):add(f'El-Kari‘a · dio {i+1}','Ajeti',81,part,words)
add('Fatir, 5–6 · šejtan kao neprijatelj','Ajeti',81,'O ljudi, Allahova prijetnja je, zaista, istina, pa neka vas nikako život na ovom svijetu ne zaslijepi i neka vas šejtan u Allaha ne pokoleba. Šejtan je, uistinu, vaš neprijatelj, pa ga takvim i smatrajte! On poziva pristaše svoje da budu stanovnici u vatri.','prijetnja istina život svijetu zaslijepi šejtan pokoleba neprijatelj pristaše stanovnici vatri')
add('Ibn Abbas · posljedice dobrih i loših djela','Pouka Ibn Abbasa',82,'Zaista, dobro djelo donosi sjaj u lice, svjetlost u srce, povećava opskrbu, daje snagu tijelu i donosi ljubav stvorenja prema onome ko čini dobro. A loše djelo je crnilo na licu, tmina u srcu, slabost u tijelu, uskraćivanje opskrbe i mržnja u ljudskim srcima prema onome ko čini loša djela.','sjaj svjetlost povećava opskrbu snagu ljubav stvorenja crnilo tmina slabost uskraćivanje opskrbe mržnja loša djela')
dova=[('Čist život i lijepa smrt','Moj Allahu! Molim Te da mi daš čist život i lijepu smrt i da u svom povratku na ahiret ne budem osramoćen niti ponižen.','čist život lijepu smrt povratku ahiret osramoćen ponižen'),('Utočište u beznađu','Gospodaru moj, ako me moji grijesi dovedu do beznađa, neka mi lijepo mišljenje o Tebi bude utočište!','grijesi beznađa lijepo mišljenje Tebi utočište'),('Pokrivanje grijeha na ahiretu','Gospodaru moj, Ti si mi pokrio sramote i grijehe na dunjaluku, ali je moja želja i potreba da mi ih pokriješ i na ahiretu još veća!','pokrio sramote grijehe dunjaluku želja potreba pokriješ ahiretu veća'),('Zaštita od sramoćenja pred svim ljudima','Moj Allahu, učinio si mi neizmjerno dobro što nisi otkrio moje grijehe dok sam živio na dunjaluku među određenom skupinom ljudi, molim Te, nemoj me osramotiti na Sudnjem danu pred svim ljudima!','neizmjerno dobro otkrio grijehe dunjaluku skupinom ljudi osramotiti Sudnjem danu svim ljudima'),('Jezik i srce','Gospodaru moj, nemoj nas učiniti od onih koji Te dozivaju i mole svojim jezicima, a svojim srcima bježe od Tebe!','dozivaju mole jezicima srcima bježe Tebe')]
add('Dova · cijeli tekst','Dova',82,' '.join(x[1] for x in dova),'čist život lijepu smrt ahiret osramoćen ponižen beznađa mišljenje utočište sramote dunjaluku osramotiti jezicima srcima')
for title,text,words in dova:add('Dova · '+title,'Dova',82,text,words)
table_ajet=[
('7:96','A da su stanovnici sela i gradova vjerovali i grijeha se klonili, Mi bismo im blagoslove i s neba i iz zemlje slali.','stanovnici vjerovali grijeha klonili blagoslove neba zemlje','Vjerovanje i klonjenje grijeha povezani su s blagoslovima.'),
('59:19','I ne budite kao oni koji su zaboravili Allaha, pa je On učinio da sami sebe zaborave; to su pravi griješnici.','zaboravili Allaha On sami sebe zaborave griješnici','Zaboravljanje Allaha vodi zaboravljanju samih sebe.'),
('42:30','Kakva god vas bijeda zadesi, to je zbog grijehova koje ste zaradili, a On mnoge i oprosti.','bijeda zadesi grijehova zaradili On mnoge oprosti','Ajet povezuje bijedu s grijesima i ističe da Allah mnoge oprosti.'),
('83:14','A nije tako! Ono što su radili prekrilo je srca njihova.','radili prekrilo srca','Učinjena djela prekrivaju srca.'),
('82:13–14','Čestiti će sigurno u Džennet, a grješnici sigurno u Džehennem.','Čestiti Džennet grješnici Džehennem','Razlikuju se ishod čestitih i ishod grješnika.')]
table_hadis=[
('Tajni i javni grijeh','Kada je grijeh učinjen tajno, šteti samo počiniocu tog grijeha, a kad se javno učini i ne sprečava se, onda škodi cijelom društvu.','grijeh tajno šteti počiniocu javno sprečava škodi cijelom društvu','Javni grijeh koji se ne sprečava šteti društvu.'),
('Posljedica zla na dunjaluku','Ko učini neko zlo bit će kažnjen za to zlo još na ovome svijetu.','učini zlo kažnjen ovome svijetu','Hadis upozorava na posljedice zla još na dunjaluku.'),
('Sramoćenje i predbacivanje','Ko sramoti i predbacuje svome bratu neki grijeh, neće umrijeti dok i on taj grijeh ne učini.','sramoti predbacuje bratu grijeh umrijeti učini','Onaj ko predbacuje drugome upozoren je na vlastito iskušenje.'),
('Zinaluk','Zinaluk (blud) vodi u siromaštvo.','Zinaluk siromaštvo','Zinaluk (blud) povezan je sa siromaštvom.'),
('Zloba i zavist','Zloba i zavist jedu dobra djela kao što vatra jede drva.','Zloba zavist dobra djela vatra drva','Zloba i zavist uništavaju dobra djela.')]
for ref,text,words,_ in table_ajet:add('Tabela · '+ref,'Ajet',82,text,words)
for title,text,words,_ in table_hadis:add('Tabela · '+title,'Hadis',82,text,words)
hadisi=[
('Kako uzajmiš, tako će ti se vratiti','Dobro djelo neće propasti, a grijeh se neće zaboraviti. Uzvišeni Allah koji svakome prema zasluzi plaća i vraća neće umrijeti. Radi šta hoćeš - kako uzajmiš tako će ti se vratiti.','Dobro djelo propasti grijeh zaboraviti Uzvišeni Allah zasluzi plaća vraća umrijeti uzajmiš vratiti'),
('Uznemiravanje muslimana','Ko uznemiri muslimana uznemirio je i mene, a ko mene uznemiri uznemirio je i Allaha, dž.š.','uznemiri muslimana mene uznemirio Allaha'),
('Svjedoci na Zemlji','Koga budete hvalili i spominjali po nekom dobru taj je zaslužio Džennet, a koga budete spominjali po zlu zaslužio je Džehennem. Vi ste Allahovi svjedoci na Zemlji.','hvalili spominjali dobru zaslužio Džennet zlu Džehennem Allahovi svjedoci Zemlji'),
('Nasilje u svađi i uzimanje zemlje','Ko nasiljem pomogne nekoga u svađi i prepiranju neprestano je u mržnji Allaha dok se ne okani. Ko nasilno uzme sebi komad zemlje srest će na budućem svijetu Allaha, a On će biti srdit na njega.','nasiljem pomogne svađi prepiranju mržnji okani nasilno uzme komad zemlje budućem svijetu Allaha On srdit'),
('Oholost','Ko se smatra i zamišlja velikim i ko se oholi u svom hodu on će sresti Allaha, a Allah će na njega biti srdit (na onome svijetu).','smatra zamišlja velikim oholi hodu Allaha srdit svijetu'),
('Zaštita nemuslimana','Ko nepravedno osumnjiči zaštićenog nemuslimana, kaznit će se zbog toga sa bičevima od vatre na Sudnjem danu.','nepravedno osumnjiči zaštićenog nemuslimana kaznit bičevima vatre Sudnjem danu'),
('Prekid odnosa s bratom','Ko napusti svoga brata i ne govori s njim godinu dana počinio je toliki grijeh kao da ga je ubio.','napusti brata govori godinu dana počinio grijeh ubio'),
('Milost, oprost i prihvatanje pokajanja','Ko nije milostiv prema drugome neće se biti milostivo ni prema njemu, ko ne oprašta drugome neće se ni njemu oprostiti, ko ne prima pokajanje od drugoga neće se ni od njega primiti.','milostiv drugome milostivo njemu oprašta oprostiti prima pokajanje drugoga primiti')]
for title,text,words in hadisi:add('Pamti i primijeni · '+title,'Hadis',83,text,words)

def clean(word):return re.sub(r'^[^\w]+|[^\w]+$', '', word, flags=re.UNICODE)
spec=[];extras=[]
for ex in exercises:
    targets=ex['clozeWords'];available=list(range(len(ex['parts'])));chosen=[]
    for word in targets:
        found=next((i for i in available if clean(ex['parts'][i])==word),None)
        assert found is not None,(ex['title'],word)
        chosen.append(found);available.remove(found)
    assert 2<=len(chosen)<=15
    spec.append(sorted(chosen))
    # Dodatni prijedlozi ostaju riječi istog izvornog teksta, uz očuvana velika slova.
    candidates=[ex['parts'][i] for i in available if len(clean(ex['parts'][i]))>=4]
    extras.append(list(dict.fromkeys(candidates))[:3])

lesson=dict(id='posljedice-grijesenja',title='Posljedice griješenja',pages='80–84',questions=questions,exercises=exercises,competencies=[],
 focus='50 pitanja · sura El-Kari‘a, cijela dova, svi tekstovi tabele, hadisi, druge religije i novi pojmovi.',
 notes=[['Glavna poruka · str. 80–81','Priprema za smrt povezana je s pokajanjem, poštenim radom, primjenom znanja i dobrim djelima. Porijeklo ne može nadoknaditi loša djela.'],['Sura El-Kari‘a · str. 81','Ljudi su upoređeni s raštrkanim leptirima, a planine s iščupanom šarenom vunom. Teška djela vode ugodnu životu, a lahka bezdanu, opisanom kao užarena vatra.'],['Svrha naredbi i zabrana · str. 81','Naredbe donose korist, a zabrane štite od štete. Grijesi opterećuju srce, prljaju dušu, zatamnjuju um i umanjuju ugled i sposobnost rasuđivanja.'],['Pouka Ibn Abbasa · str. 82','Dobro djelo povezano je sa sjajem lica, svjetlošću srca, opskrbom, snagom i ljubavlju stvorenja; loše djelo s njihovim suprotnostima. Ovo je pouka Ibn Abbasa, ne označava se kao Poslanikov hadis.'],['Učimo dovu · str. 82',' '.join(x[1] for x in dova)],['Pamti i primijeni · str. 83','Hadisi upozoravaju na uznemiravanje, nasilje, nepravedno uzimanje zemlje, oholost, nepravednu sumnju prema zaštićenom nemuslimanu i prekid odnosa. Pozivaju na milost, oprost i prihvatanje pokajanja.'],['Saznajmo o drugima · str. 83','Pitanja prate opis u udžbeniku: pakao i katoličko čistilište, Gehenna u rabinskoj literaturi, boravak do dvanaest mjeseci prema navedenom većinskom shvatanju i presuda u mesijansko doba. Ovi opisi prenose rubriku udžbenika, a ne sva tumačenja unutar tih religija.'],['Nauči nove pojmove · str. 84','Teolog – stručnjak u oblasti nekog vjerskog učenja. Rabin – židovski svećenik, učenjak. Mesija – spasitelj, kralj, pomazanik.'],['Odaberi zadaću · str. 84','Sastav: „Mudrost je živjeti unutar granica”. Crtež o posljedicama griješenja, razgovor s roditeljima i bližnjima te razmišljanje zašto je zabranjena kamata.']],
 tables=[dict(title='Razmisli i uradi · ajeti (str. 82)',headers=['Ajet iz udžbenika','Moguća pouka o posljedici'],rows=[[f'{text} ({ref})',meaning] for ref,text,_,meaning in table_ajet],note='U udžbeniku su polja „Posljedica” prazna. Druga kolona ovdje sadrži obrazovne sažetke poruka, a ne dodatni kur’anski tekst. Ne služi prosuđivanju uzroka nevolje pojedine osobe.'),dict(title='Razmisli i uradi · hadisi (str. 82)',headers=['Hadis iz udžbenika','Moguća pouka o posljedici'],rows=[[text,meaning] for _,text,_,meaning in table_hadis],note='Posljedice su sažete za vježbu; tekstovi hadisa preneseni su kako su navedeni u udžbeniku.')],
 note='Tekstovi su preneseni iz udžbenika, str. 80–84; crtice nastale prijelomom riječi su uklonjene. Ajeti, dova i hadisi vježbaju se riječ po riječ. Izvori hadisa izvan udžbenika nisu dodavani.')
assert len(exercises)==33
data=dict(lesson=lesson,spec=spec,extra=extras)
(DEST/'data'/'lesson-21.js').write_text('/* Posljedice griješenja · štampane str. 80–84. */\nVQ_LESSON_DATA.push('+json.dumps(data,ensure_ascii=False,indent=2)+');\n',encoding='utf-8')
print(f'Lekcija 21: {len(questions)} pitanja, {len(exercises)} slaganja i dopunjavanja.')

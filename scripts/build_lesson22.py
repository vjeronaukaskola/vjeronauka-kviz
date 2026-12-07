"""Moralnost u životu, štampane stranice 85–87; generator dodatne lekcije."""
import json,re
from pathlib import Path
ROOT=Path(__file__).resolve().parent.parent
DEST=ROOT/'development-v2' if (ROOT/'development-v2').exists() else ROOT
ROWS='''85|Moj moralni uzor|Zašto su vršnjaci voljeli Adnana?|Zbog iskrenosti, pouzdanosti i spremnosti da pomogne.|Zbog oponašanja omiljenog glumca.|Zbog obećanja koja nije smatrao obavezom.|Zbog želje da uvijek pobijedi bez obzira na pravila.
85|Moj moralni uzor|Kako Adnan pokazuje da je „obećanje dug”?|Ispunjava dogovoreno i ozbiljno shvata dato obećanje.|Obećava samo ono što će drugi uraditi.|Dogovor mijenja kad mu više nije zanimljiv.|Obećanje smatra važnim jedino pred odraslima.
85|Moj moralni uzor|Koji niz opisuje Adnanov odnos prema drugima?|Poštovanje djevojčica i starijih, zaštita mlađih i uvažavanje nastavnika.|Poštovanje nastavnika uz ponižavanje vršnjaka.|Zaštita mlađih samo kada to donosi pohvalu.|Lijep odnos prema odraslima uz ružne riječi prema djeci.
85|Moj moralni uzor|Gdje je Adnan našao nadahnuće za svoje ponašanje?|Čitajući knjigu o Muhammedu, a.s., svom moralnom uzoru.|Prateći život omiljenog pjevača.|Oponašajući junaka iz filma koji je vidio s Harunom.|U savjetu da je popularnost važnija od ponašanja.
85|Moj moralni uzor|Šta znači Poslanikovo ime prema Adnanovom objašnjenju?|Puno hvaljeni.|Slobodno, bez straha.|Životopis.|Skup društvenih pravila.
85|Moj moralni uzor|Koja poruka povezuje događaj sa svadbom i Harunov prijedlog zabave?|Muhammed je zaspao prije ulaska na slavlje; prijatelji žele zabavu na koju bi ga mogli bez straha pozvati.|Muhammed je učestvovao cijelu noć pa prijatelji žele isto.|Prijatelji zaključuju da ponašanje na zabavi nema veze s moralom.|Harun predlaže da odvoje ponašanje pred odraslima od ponašanja među vršnjacima.
86|Nauči nove pojmove|Šta je moral prema pojmovniku?|Skup pravila određenog društva o međusobnim odnosima ljudi i zajednica; krepost, poštenje, vrlina, čestitost, etika.|Samo pravila o vanjskom izgledu i odijevanju.|Isključivo životopis Muhammeda, a.s.|Ponašanje koje zavisi samo od trenutnog raspoloženja.
86|Nauči nove pojmove|Koji niz objašnjava ahlak?|Ćud, moral, odgoj, etika.|Sloboda, sigurnost, odsustvo straha.|Životopis, historija, predanje.|Slava, popularnost, oponašanje.
86|Nauči nove pojmove|Šta znači sira?|Životopis Muhammeda, a.s.|Skup pravila o trgovini.|Slobodno, bez straha.|Ćud i raspoloženje pojedinca.
86|Nauči nove pojmove|Kako pojmovnik objašnjava riječ serbez?|Slobodno, bez straha.|Tajno, bez svjedoka.|Naglo, bez razmišljanja.|Uporno, bez popuštanja.
86|Uradi, pokaži|Šta upisuješ u „Moj moralni plus”?|Svoje pozitivne moralne postupke i osobine.|Tuđe postupke koje želiš osuditi.|Samo fizičke osobine i talente.|Svoje nemoralne postupke bez plana promjene.
86|Uradi, pokaži|Čemu služe kolone „Mogućnosti napredovanja”?|Planiranju unapređenja pozitivnih osobina i promjene negativnih.|Samo nabrajanju mana drugih učenika.|Dokazivanju da pozitivne osobine ne treba razvijati.|Opravdavanju postupaka upisanih u moralni minus.
86|Uradi, pokaži|S kim je predviđen razgovor o rezultatima samoanalize?|S vršnjacima, nastavnikom i roditeljima.|Isključivo s osobom koju smatramo slavnom.|Samo s onima koji će uvijek odobriti naše postupke.|Samo s nepoznatim osobama na internetu.
86|Pamti primijeni|Na koju poteškoću pri izboru poznatih osoba za uzore upozorava lekcija?|Mladi mogu poznavati njihovu popularnu sliku, a ne i tamnu stranu života.|Svaka popularna osoba nužno ima najljepše ponašanje.|Poznavanje životopisa automatski znači da je uzor moralan.|Umijeće pjevanja ili sporta zamjenjuje moralne osobine.
86|Pamti primijeni|Koji kriterij najbolje slijedi upozorenje lekcije o uzorima?|Procjenjivati postupke, govor i odnos prema drugima, a ne samo popularnost.|Birati onoga ko ima najveći broj obožavatelja.|Oponašati sve navike osobe čiji nam se nastup sviđa.|Zanemariti odnos prema roditeljima ako je osoba uspješna.
86|Pamti primijeni|Koje opasnosti lekcija navodi kod nemoralnih uzora?|Ovisnost o drogi ili alkoholu, nepristojno izražavanje i nepoštovanje drugih.|Pošten rad, skromnost i pomaganje roditeljima.|Umjerenost, hrabrost i blagost.|Odgovornost za obećanja i povjerene stvari.
86|El-Ahzab, 21|Koga ajet El-Ahzab, 21, predstavlja kao divan uzor?|Allahovog Poslanika.|Svaku osobu koju društvo najviše hvali.|Samo najbogatijeg člana zajednice.|Svaku osobu s velikim brojem sljedbenika.
86|El-Ahzab, 21|Za koga je u ajetu posebno vezano slijeđenje divnog uzora?|Za onoga ko se nada Allahovoj milosti i nagradi na onome svijetu i često Allaha spominje.|Za onoga ko traži samo odobravanje vršnjaka.|Za onoga ko se oslanja isključivo na porijeklo.|Za onoga ko poznaje tuđe mane, ali ne mijenja svoje postupke.
86|El-Ahzab, 21|Koji postupak najbolje primjenjuje poruku ajeta u svakodnevnom životu?|Povezati nadu u Allahovu milost s čestim spominjanjem Allaha i slijeđenjem Poslanikovog ponašanja.|Smatrati da je dovoljno znati ime uzora bez slijeđenja njegovih postupaka.|Nagradu očekivati samo zbog popularnosti među ljudima.|Odvojiti sjećanje na Allaha od odnosa prema ljudima.
86|Pamti primijeni · prava mjera|Koji parovi odgovaraju opisu Poslanikove odmjerenosti?|Hrabar, ali ne surov; uporan, ali ne tvrdoglav.|Hrabar i surov; uporan i tvrdoglav.|Blag, ali nepouzdan; mudar, ali prepreden.|Lijep, ali ohol; dobar, ali nepravedan.
86|Pamti primijeni · prava mjera|Šta se u lekciji navodi kao tajna snage kojom je osvajao okolinu?|Sve osobine u njegovoj osobi bile su dovedene do prave mjere.|Isticanje jedne vrline uz zanemarivanje svih ostalih.|Popuštanje svakom zahtjevu bez rasuđivanja.|Nastojanje da se nad drugima ostvari prevlast surovošću.
87|Pamti primijeni|Na koje je postupke Poslanik posebno upozoravao?|Tračanje, laganje, krađu, vrijeđanje i nepristojne postupke.|Iskrenost, milost, pomaganje i umjerenost.|Uvažavanje roditelja i poštovanje nastavnika.|Preispitivanje vlastitih postupaka i popravljanje ponašanja.
87|Hadiski savjeti|Kako savjet opisuje sumnju?|Kao najgori govor kojeg se treba kloniti.|Kao dovoljan dokaz protiv svakog čovjeka.|Kao zamjenu za provjeravanje vlastitih postupaka.|Kao vrlinu koja opravdava uhođenje.
87|Hadiski savjeti|Koji niz zabranjenih postupaka odgovara navedenom savjetu?|Uhođenje, grabljenje, zavist, mržnja i spletkarenje.|Pomaganje, oprost, iskrenost i poštovanje.|Savjetovanje, učenje i ispunjavanje obećanja.|Skromnost, milost i čuvanje povjerenog.
87|Hadiski savjeti|Kako treba postupati prema bratu muslimanu?|Ne činiti mu nepravdu, ne ponižavati ga i ne potcjenjivati.|Potcjenjivati ga ako ima manje imetka.|Ponižavati ga radi vlastitog ugleda.|Činiti mu nepravdu ako to niko ne vidi.
87|Hadiski savjeti|Šta se navodi kao čovjeku dovoljan grijeh?|Da potcijeni svoga brata muslimana.|Da razgovara o vlastitim slabostima.|Da čuva tuđi imetak.|Da se suzdrži od spletkarenja.
87|Hadiski savjeti|Koje su tri vrijednosti drugog muslimana zaštićene u navedenom tekstu?|Imetak, život i čast.|Porijeklo, slava i popularnost.|Izgled, odjeća i sportski uspjeh.|Glas, visina i tjelesna snaga.
87|Hadiski savjeti|Šta Allah gleda prema navedenom savjetu?|Srca i djela, a ne oblike i tijela.|Samo oblike i tijela.|Samo ono što drugi govore o nama.|Samo broj javnih pohvala.
87|Hadiski savjeti|Na šta je Poslanik pokazivao ponavljajući „Bogobojaznost je ovdje”?|Na svoja prsa.|Na tuđi imetak.|Na lijepu odjeću.|Na mjesto održavanja zabave.
87|Hadiski savjeti|Koju granicu navodi savjet o negovorenju s bratom?|Nije dozvoljeno ne govoriti s njim više od tri dana.|Nije dozvoljeno ne govoriti tek nakon cijele godine.|Prekid govora nema vremenskog ograničenja.|Prekid je opravdan sve dok druga osoba ne prizna svaku našu tvrdnju.
87|Učimo na primjeru Muhammeda, a.s.|Ko je rekao da je Poslanikov moral bio Kur’an?|Aiša, r.a.|Adnanov nastavnik u priči.|Harun u razgovoru o zabavi.|Neimenovani sportista iz rubrike o uzorima.
87|Učimo na primjeru Muhammeda, a.s.|Koju svrhu poslanstva ističe hadis „Poslan sam…”?|Usavršavanje morala kod ljudi.|Sticanje popularnosti bez obzira na postupke.|Zamjenu dobrih djela lijepim izgledom.|Oslobađanje ljudi od odgovornosti za govor.
87|Učimo na primjeru Muhammeda, a.s.|Koja veza između vjerovanja, ponašanja i porodice stoji u hadisu?|Najbolji vjernici imaju najljepše ponašanje, a najboljeg ponašanja su oni koji se najbolje ponašaju prema porodicama.|Najbolje ponašanje mjeri se samo odnosom prema nepoznatim ljudima.|Lijepo ponašanje izvan kuće opravdava grubost u porodici.|Porodični odnos nema veze s procjenom ponašanja.
87|Učimo na primjeru Muhammeda, a.s.|Ko će prema hadisu sjediti najbliže Poslaniku na Sudnjem danu?|Oni koji imaju najljepše ponašanje.|Oni koji su imali najveći ugled bez obzira na ponašanje.|Oni koji su najviše govorili o tuđim slabostima.|Oni koji su se najviše isticali izgledom.
87|Učimo na primjeru Muhammeda, a.s.|Šta će, prema hadisu, najviše ljudi uvesti u Džennet?|Bogobojaznost i lijepo ponašanje.|Samo tjelesna ljepota i popularnost.|Samo poznavanje tuđih životopisa.|Tvrdoglavost i nadmetanje u imetku.
87|Naučimo dovu|Koji niz sadrži sve četiri stvari od kojih se traži zaštita u dovi?|Beskorisno znanje, nepokorno srce, nezasita duša i dova koju Allah ne prima.|Korisno znanje, pokorno srce, zadovoljna duša i primljena dova.|Neznanje, bolest, putovanje i umor.|Siromaštvo, samoća, starost i nesanica.
87|Naučimo dovu|Koja dva izraza pravilno dopunjavaju „od … znanja, … srca”?|Beskorisnog i nepokornog.|Nepokornog i beskorisnog.|Nezasitog i primljenog.|Korisnog i smirenog.
87|Naučimo dovu|Kakva duša se spominje u dovi?|Nezasita duša.|Zadovoljna duša.|Smirena duša.|Zahvalna duša.
87|Naučimo dovu|Koja molba zatvara dovu?|Zaštita od dove koju Allah ne prima.|Da čovjek bude poznatiji od svojih vršnjaka.|Da ne mora popravljati vlastito ponašanje.|Da mu popularnost zamijeni dobra djela.
87|Izaberi zadaću|Šta je završni zadatak nakon prepoznavanja vlastite moralne slabosti?|Primijeniti Poslanikove savjete, pratiti promjene na sebi i u okolini te napisati kratak sastav.|Nabrojati slabosti drugih bez promjene vlastitog ponašanja.|Sakriti problem i odustati od svakog preispitivanja.|Samo naučiti definiciju morala bez primjene.'''
questions=[]
for line in ROWS.splitlines():
    page,section,q,a,*wrong=line.split('|');i=len(questions);correct=(i*3+2)%4;opts=wrong[:];opts.insert(correct,a)
    questions.append(dict(id=f'moralnost-u-zivotu-q{i+1:03}',q=q,opts=opts,correct=correct,ex=f'Prema rubrici „{section}” (str. {page}): {a}',page=int(page),section=section,afterIntro=section!='Moj moralni uzor'))
assert len(questions)==40
exercises=[]
def add(title,kind,page,text,words):
    n=len(exercises)+1;exercises.append(dict(id=f'moralnost-u-zivotu-s{n:03}',clozeId=f'moralnost-u-zivotu-d{n:03}',title=title,kind=kind,source=f'Udžbenik, str. {page}',parts=text.split(),clozeWords=words.split()))
add('El-Ahzab, 21 · divan uzor','Ajet',86,'Vi u Allahovom Poslaniku imate divan uzor za onoga koji se nada Allahovoj milosti i nagradi na onome svijetu, i koji često Allaha spominje.','Allahovom Poslaniku divan uzor nada milosti nagradi svijetu često Allaha spominje')
add('Prava mjera osobina','Poučni tekst',86,'Muhammed, a.s., bio je lijep, ali ne ljepotan; bio je dobar ali ne dobričina; bio je hrabar, ali ne surov; bio je pametan ali ne filozof; bio je vizionar, ali ne sanjalica; bio je uporan, ali ne tvrdoglav; bio je mudar, ali ne prepreden.','lijep ljepotan dobar dobričina hrabar surov pametan filozof vizionar sanjalica uporan tvrdoglav mudar prepreden')
advice=[
('Sumnja','Klonite se sumnje! Sumnja je najgori govor!','Klonite sumnje najgori govor'),
('Međusobni odnosi','Ne uhodite jedni druge, ne grabite se, ne zavidite jedni drugima, ne mrzite jedni druge, ne spletkarite jedni protiv drugih!','uhodite grabite zavidite mrzite spletkarite protiv'),
('Bratstvo i dostojanstvo','Musliman je muslimanu brat. Ne čini mu nepravdu, ne ponižava ga i ne potcjenjuje. Dovoljan je čovjeku grijeh da potcijeni svoga brata muslimana.','Musliman brat nepravdu ponižava potcjenjuje grijeh potcijeni brata'),
('Zaštićene vrijednosti','Svakom muslimanu je zabranjeno kod drugog muslimana: imetak, život i čast.','zabranjeno imetak život čast'),
('Srca i djela','Allah, doista, ne gleda u vaše oblike i vaša tijela, On gleda u vaša srca i djela.','Allah oblike tijela On srca djela'),
('Bogobojaznost','Bogobojaznost je ovdje, bogobojaznost je ovdje, bogobojaznost je ovdje – pokazivao je na svoja prsa.','Bogobojaznost ovdje bogobojaznost pokazivao prsa'),
('Prekid razgovora','Nije dozvoljeno muslimanu da ne govori sa svojim bratom više od tri dana.','dozvoljeno govori bratom tri dana')]
full='Klonite se sumnje! Sumnja je najgori govor! Ne uhodite jedni druge, ne grabite se, ne zavidite jedni drugima, ne mrzite jedni druge, ne spletkarite jedni protiv drugih!… Musliman je muslimanu brat. Ne čini mu nepravdu, ne ponižava ga i ne potcjenjuje. Dovoljan je čovjeku grijeh da potcijeni svoga brata muslimana. Svakom muslimanu je zabranjeno kod drugog muslimana: imetak, život i čast… Allah, doista, ne gleda u vaše oblike i vaša tijela, On gleda u vaša srca i djela… Bogobojaznost je ovdje, bogobojaznost je ovdje, bogobojaznost je ovdje – pokazivao je na svoja prsa. … Nije dozvoljeno muslimanu da ne govori sa svojim bratom više od tri dana.'
add('Hadiski savjeti · cijeli odlomak','Hadiski savjeti',87,full,'sumnje uhodite grabite zavidite mrzite spletkarite nepravdu ponižava potcjenjuje imetak život čast srca djela tri')
for title,text,words in advice:add('Savjet · '+title,'Hadiski savjet',87,text,words)
add('Aiša, r.a. · Poslanikov moral','Riječi Aiše, r.a.',87,'Poslanikov moral, bio je Kur’an!','moral Kur’an')
add('Svrha poslanstva','Hadis',87,'Poslan sam da usavršim moral kod ljudi.','Poslan usavršim moral ljudi')
add('Najbolje ponašanje prema porodici','Hadis',87,'Najbolji vjernici su oni koji imaju najljepše ponašanje, a najboljeg ponašanja od vas su oni koji se najbolje ponašaju prema svojim porodicama.','Najbolji vjernici najljepše ponašanje najboljeg najbolje ponašaju porodicama')
add('Blizina Poslaniku na Sudnjem danu','Hadis',87,'Najdraži od vas su mi oni koji imaju najljepše ponašanje, oni će sjediti najbliže meni na Sudnjem danu.','Najdraži najljepše ponašanje sjediti najbliže Sudnjem danu')
add('Put u Džennet','Hadis',87,'Bogobojaznost i lijepo ponašanje će najviše ljudi uvesti u Džennet','Bogobojaznost lijepo ponašanje uvesti Džennet')
add('Dova za zaštitu od četiri stvari','Dova iz hadisa',87,'Gospodaru moj, utječem Ti se od beskorisnog znanja, nepokornog srca, nezasite duše i dove koju Ti ne primaš!','utječem beskorisnog znanja nepokornog srca nezasite duše dove primaš')
def clean(w):return re.sub(r'^[^\w]+|[^\w]+$','',w)
spec=[];extra=[]
for e in exercises:
    remaining=list(range(len(e['parts'])));indices=[]
    for w in e['clozeWords']:
        i=next((i for i in remaining if clean(e['parts'][i])==w),None);assert i is not None,(e['title'],w)
        indices.append(i);remaining.remove(i)
    assert 2<=len(indices)<=15
    spec.append(sorted(indices));extra.append(list(dict.fromkeys(e['parts'][i] for i in remaining if len(clean(e['parts'][i]))>=4))[:3])
assert len(exercises)==16
lesson=dict(id='moralnost-u-zivotu',title='Moralnost u životu',pages='85–87',questions=questions,exercises=exercises,competencies=[],focus='40 pitanja · moralni uzor, četiri nova pojma, samoprocjena, El-Ahzab 21, hadiski savjeti i dova.',notes=[
['Moj moralni uzor · str. 85','Adnan je iskren, pouzdan, poštuje obećanja i druge ljude. Njegov moralni uzor je Muhammed, a.s. Harun predlaže zabavu na koju bi bez straha mogli pozvati Poslanika.'],
['Nauči nove pojmove · str. 86','Moral – skup pravila određenog društva o sadržaju i načinu međusobnih odnosa ljudi i ljudskih zajednica, krepost, poštenje, vrlina, čestitost, etika. Ahlak – ćud, moral, odgoj, etika. Sira – životopis Muhammeda, a.s. Serbez – slobodno, bez straha.'],
['Izbor uzora · str. 86','Popularnost nije dovoljna za procjenu moralnosti uzora. Lekcija upozorava na oponašanje nepristojnosti, poroka i nepoštovanja drugih. Ajet El-Ahzab, 21, upućuje na Allahovog Poslanika kao divan uzor.'],
['Prava mjera · str. 86','Hrabrost nije surovost, upornost nije tvrdoglavost, mudrost nije prepredenost. Tekst naglašava odmjerenost osobina.'],
['Hadiski savjeti · str. 87','Čuvati se sumnje, uhođenja, zavisti, mržnje, spletkarenja, nepravde, ponižavanja i potcjenjivanja. Zaštićeni su imetak, život i čast. Allah gleda srca i djela. Savjet zabranjuje negovorenje s bratom duže od tri dana.'],
['Učimo na primjeru Muhammeda, a.s. · str. 87','Aiša, r.a., kaže da je Poslanikov moral bio Kur’an. Hadisi ističu usavršavanje morala, lijepo ponašanje prema porodici, blizinu Poslaniku na Sudnjem danu te bogobojaznost i lijepo ponašanje kao put u Džennet.'],
['Naučimo dovu · str. 87',' '.join(exercises[-1]['parts'])],
['Izaberi zadaću · str. 87','Uporedi osobine poznate osobe s Poslanikovim osobinama; predstavi moralnost bojom; izvedite igrokaz o Adnanu. Prepoznaj vlastitu moralnu slabost, primijeni savjete, prati promjene i napiši sastav.']],tables=[dict(title='Moj moralni plus i minus · str. 86',headers=['Dio izvorne tabele','Uputa za samoanalizu'],rows=[['Moj moralni plus','Napiši svoje pozitivne moralne postupke i osobine.'],['Mogućnosti napredovanja (plus)','Razmisli kako unaprijediti pozitivne osobine.'],['Moj moralni minus','Napiši postupke i osobine koje ne smatraš moralnim.'],['Mogućnosti napredovanja (minus)','Razmisli kako promijeniti negativne postupke i osobine.']],note='Izvorna tabela ima četiri kolone i prazna polja za učenika. Ovdje je preuređena u redove radi čitljivosti; upute su sažeci zadatka, a ne unaprijed dati lični odgovori. O rezultatima razgovaraj s vršnjacima, nastavnikom i roditeljima.')],note='Tekstovi prema udžbeniku, str. 85–87. Riječi Aiše, r.a., izdvojene su od hadisa. U završnoj dovi zamjenica Ti koja se odnosi na Allaha napisana je velikim slovom. Ova lekcija nema rubriku „Saznajmo o drugima”.')
(DEST/'data/lesson-22.js').write_text('/* Moralnost u životu · str. 85–87. */\nVQ_LESSON_DATA.push('+json.dumps(dict(lesson=lesson,spec=spec,extra=extra),ensure_ascii=False,indent=2)+');\n',encoding='utf-8')
print('Lekcija 22: 40 pitanja i po 16 vježbi slaganja i dopunjavanja.')

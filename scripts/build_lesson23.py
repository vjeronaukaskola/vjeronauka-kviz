"""Kako biti moralan, štampane stranice 88–89. Ne mijenja ranije lekcije."""
import json, re
from pathlib import Path
ROOT = Path(__file__).resolve().parent.parent
ID = 'kako-biti-moralan'
ROWS = '''88|Primjeri praktične moralnosti|Čije iskustvo opisuje priča o praktičnoj moralnosti?|Abdullaha ibn Amra, ashaba koji je tražio odgovor kako biti moralan.|Haruna koji je planirao zabavu.|Adnana koji je čitao siru.|Čovjeka koji je tražio izgubljeni novac.
88|Primjeri praktične moralnosti|Kako je Poslanik najavio čovjeka koji će se pojaviti?|Kao stanovnika Dženneta.|Kao najbogatijeg čovjeka u gradu.|Kao osobu koja nikada ne spava.|Kao čovjeka poznatog po slavi među ljudima.
88|Primjeri praktične moralnosti|Ko se pojavio nakon Poslanikove najave?|Čovjek od ensarija, kojem je s brade kapala voda od abdesta i koji je obuću nosio lijevom rukom.|Nepoznati trgovac koji je nosio robu.|Čovjek koji je isticao svoje bogatstvo.|Mladić koji je tražio da mu drugi služe.
88|Primjeri praktične moralnosti|Koliko puta je najava ponovljena i ko se pojavljivao?|Tri puta, svaki put isti čovjek.|Dvaput, svaki put drugi čovjek.|Jednom, a zatim se više nije pojavio.|Četiri puta, uz četiri različita čovjeka.
88|Primjeri praktične moralnosti|Zašto je Abdullah želio boraviti kod tog čovjeka?|Da upozna njegova djela i postupke te otkrije tajnu njegovog uspjeha.|Da sazna koliko ima imetka.|Da pronađe razlog za javno ponižavanje.|Da izbjegne svaki razgovor o vjeri.
88|Primjeri praktične moralnosti|Kako je Abdullah objasnio molbu za utočište?|Rekao je da je u svađi s ocem i da tri dana i tri noći neće biti kod kuće.|Odmah je rekao da želi popisati domaćinov imetak.|Tvrdio je da mu je Poslanik naredio da se preseli zauvijek.|Rekao je da želi kupiti domaćinovu kuću.
88|Primjeri praktične moralnosti|Kako je domaćin reagovao na molbu?|Primio ga je bez mnogo ispitivanja.|Tražio je da mu prvo donese poklon.|Odbio ga je jer ga ne poznaje dovoljno.|Prihvatio ga je samo na nekoliko trenutaka.
88|Primjeri praktične moralnosti|Šta je Abdullah zapazio tokom boravka?|Čovjek je u noćnoj budnosti spominjao i veličao Allaha, a govorio je o dobrim i lijepim temama.|Čovjek je stalno ogovarao druge i hvalio sebe.|Čovjek nije ni s kim razgovarao i nije obavljao namaz.|Čovjek je tražio pohvalu za svaki postupak.
89|Otkrivanje tajne uspjeha|Šta je Abdullah priznao nakon trećeg dana?|Da između njega i oca nije bilo ni ljutnje ni svađe.|Da nikada nije čuo Poslanikovu najavu.|Da je došao samo radi trgovine.|Da ne želi saznati ništa o domaćinovom ponašanju.
89|Otkrivanje tajne uspjeha|Koji je bio njegov stvarni cilj, prema priznanju?|Vidjeti domaćinova djela i postupke i slijediti ga u njima.|Uporediti veličinu njihove imovine.|Provjeriti koliko ljudi poznaje domaćina.|Tražiti da domaćin promijeni sve svoje navike.
89|Otkrivanje tajne uspjeha|Koju je posebnu vrijednost domaćin prepoznao kod sebe?|Nema neiskrenosti ni obmane prema ijednom muslimanu niti zavisti na dobro koje je Allah nekome podario.|Nikome ne govori ništa o svom bogatstvu, ali zavidi uspješnima.|Smatra da je dovoljno lijepo izgledati pred gostima.|Čini dobra djela samo kada za njih dobije pohvalu.
89|Otkrivanje tajne uspjeha|Na šta domaćin kaže da ne zavidi?|Na dobro koje je Allah Uzvišeni nekome podario.|Samo na predmete koji mu nisu zanimljivi.|Samo na uspjehe najbližih prijatelja.|Na tuđe dobro samo dok ga i sam ima više.
89|Otkrivanje tajne uspjeha|Šta je Abdullah prepoznao kada je čuo odgovor?|Da je domaćin postigao moralnu vrijednost u kojoj oni nisu u stanju izdržati.|Da nema nikakve veze između srca i moralnosti.|Da je tajna uspjeha isključivo u odjeći.|Da treba prestati truditi se oko svog ponašanja.
89|Pitanja za razgovor · primjena|Koji postupak najbolje primjenjuje domaćinovo odsustvo zavisti?|Iskreno se radovati drugovom uspjehu i ne željeti da izgubi dobro koje ima.|Umanjivati drugov uspjeh da bismo bolje izgledali.|Širiti sumnje o uspješnom drugu.|Željeti da drug izgubi nagradu koju je dobio.
89|Pitanja za razgovor · primjena|Koji primjer najbolje pokazuje odsustvo neiskrenosti i obmane?|Iskreno objasniti svoje namjere i ne dovoditi drugoga u zabludu.|Prikazati tuđi rad kao vlastiti.|Sakriti bitnu istinu radi lične koristi.|Davati obećanja koja ne namjeravamo ispuniti.
89|Pitanja za razgovor|Šta treba preispitati kod sebe prema završnom pitanju za razgovor?|Vlastite posebne moralne vrijednosti i mogućnost da ih razvijamo.|Samo mane drugih učenika.|Samo svoj izgled u odnosu na vršnjake.|Samo broj ljudi koji nas hvale.
89|Uradi, pokaži|Kako treba nastaviti rad s dobijenim odgovorima?|Razgovarati s nastavnikom, vršnjacima i roditeljima, uporediti odgovore i podijeliti iskustva.|Zadržati odgovore bez razgovora ili poređenja.|Razgovarati samo s onima koji će nas pohvaliti.|Objaviti tuđe slabosti bez njihovog znanja.
89|Et-Tevbe, 71|Kako ajet opisuje odnos vjernika i vjernica?|Prijatelji su jedni drugima.|Suparnici su koji ne trebaju sarađivati.|Odgovorni su samo za vlastiti ugled.|Ne trebaju brinuti o međusobnim odnosima.
89|Et-Tevbe, 71|Koje dvije dužnosti prema djelima ajet povezuje?|Tražiti da se čine dobra djela i odvraćati od nevaljalih.|Hvaliti samo svoja djela i prešućivati svaku nepravdu.|Činiti dobro samo zbog nagrade od ljudi.|Osuđivati ljude bez brige o vlastitim postupcima.
89|Et-Tevbe, 71|Koje dvije konkretne obaveze ajet navodi uz dobro djelovanje?|Obavljanje molitve i davanje zekata.|Sakupljanje imetka i izbjegavanje pomoći.|Brigu o izgledu i sticanje slave.|Putovanje i trgovinu kao jedine dužnosti.
89|Et-Tevbe, 71|Kome se pokoravaju vjernici opisani u ajetu?|Allahu i Poslaniku Njegovu.|Samo običajima koji im odgovaraju.|Svakoj popularnoj osobi bez procjene.|Isključivo vlastitim trenutnim željama.
89|Et-Tevbe, 71|Šta ajet obećava onima koji su opisani navedenim djelima?|Allah će im se sigurno smilovati.|Nikada neće imati nijednu životnu obavezu.|Svi ljudi će ih uvijek hvaliti.|Uvijek će posjedovati više od drugih.
89|Et-Tevbe, 71|Kojim svojstvima se Allah opisuje na završetku navedenog ajeta?|Silan i Mudar.|Ovisan i slab.|Nemoćan i neobaviješten.|Promjenjiv i nepravedan.
89|Et-Tevbe, 71 · primjena|Koji postupak najpotpunije slijedi poruku ajeta?|Podsticati dobro, odvraćati od nevaljalog, obavljati molitvu, davati zekat i pokoravati se Allahu i Poslaniku.|Samo govoriti o dobru bez obaveza i postupaka.|Pomagati jedino onima koji nude protuuslugu.|Smatrati da prijateljstvo opravdava svako nevaljalo djelo.
89|Naučimo dovu|Koje četiri stvari tražimo u dovi iz lekcije?|Pravu uputu, istinsku bogobojaznost, pravu čednost i neovisnost od ljudi.|Slavu, bogatstvo, nadmoć i pohvalu ljudi.|Samo zdravlje, dug život, putovanje i odmor.|Uspjeh bez truda, imetak bez odgovornosti, vlast i popularnost.
89|Naučimo dovu|Kome se obraćamo riječima „ja Te molim”?|Allahu.|Domaćinu iz priče.|Abdullahu ibn Amru.|Ljudima od kojih tražimo pohvalu.
89|Naučimo dovu|Koji izraz završava popis molbi u dovi?|Neovisnost od ljudi.|Ovisnost o tuđem odobravanju.|Prednost nad svim vršnjacima.|Oslobađanje od svake obaveze.
89|Izaberi zadaću · hadis|Koji kratki hadis treba razmotriti kroz praktičnu primjenu?|Vjera je savjet.|Obećanje je dug.|Poštenje nema cijenu.|Dobro se dobrim vraća.
89|Izaberi zadaću|Koja dva zadatka traže procjenu moralnosti u današnjem okruženju?|Prepoznati primjere nemoralnosti i analizirati omiljenu pjesmu ili film iz perspektive morala i nemorala.|Popisati samo najpopularnije pjesme i filmove.|Porediti isključivo zaradu glumaca i pjevača.|Procjenjivati kvalitet slike bez razmatranja poruke.
89|Izaberi zadaću|Šta treba uraditi nakon konkretnog moralnog djela?|Osvrnuti se na osjećanja, zapisati ih i podijeliti iskustvo s vršnjacima.|Tražiti da nas svi javno pohvale.|Smatrati da više ne trebamo raditi na sebi.|Umjesto svog iskustva opisati samo tuđe greške.'''
questions=[]
for line in ROWS.splitlines():
    page,section,q,a,*wrong=line.split('|');i=len(questions);correct=(i*3+2)%4
    opts=wrong[:];opts.insert(correct,a)
    questions.append(dict(id=f'{ID}-q{i+1:03}',q=q,opts=opts,correct=correct,
        ex=f'Prema rubrici „{section}” (str. {page}): {a}',page=int(page),section=section,afterIntro=int(page)==89))
assert len(questions)==30
exercises=[]
def add(title,kind,page,text,words):
    n=len(exercises)+1
    exercises.append(dict(id=f'{ID}-s{n:03}',clozeId=f'{ID}-d{n:03}',title=title,kind=kind,
        source=f'Udžbenik, str. {page}',parts=text.split(),clozeWords=words.split()))
add('Najava stanovnika Dženneta','Poslanikove riječi u hadiskom kazivanju',88,
    'Među vama će se pojaviti čovjek koji je stanovnik Dženneta.','pojaviti čovjek stanovnik Dženneta')
add('Ponovljena najava · Abdullahovo prenošenje','Poslanikove riječi u hadiskom kazivanju',89,
    'Među vama će se sada pojaviti čovjek od stanovnika Dženneta,','sada pojaviti čovjek stanovnika Dženneta')
add('Tajna uspjeha · riječi domaćina','Riječi čovjeka iz kazivanja',89,
    'Kod mene nema neiskrenosti i obmane prema ijednom muslimanu, niti zavisti na dobro koje je Allah Uzvišeni nekom podario.',
    'neiskrenosti obmane ijednom muslimanu zavisti dobro Allah Uzvišeni podario')
add('Abdullahovo priznanje','Riječi Abdullaha ibn Amra',89,
    'Ovo je to što si postigao, a što mi nismo u stanju izdržati.','postigao nismo stanju izdržati')
part1='A vjernici i vjernice su prijatelji jedni drugima: traže da se čine dobra djela, a od nevaljalih odvraćaju, i molitvu obavljaju i zekat daju, i Allahu i Poslaniku Njegovu se pokoravaju.'
part2='To su oni kojima će se Allah, sigurno, smilovati. - Allah je doista Silan i Mudar.'
add('Et-Tevbe, 71 · cijeli ajet','Ajet',89,part1+' '+part2,
    'vjernici vjernice prijatelji dobra djela nevaljalih odvraćaju molitvu zekat Poslaniku pokoravaju smilovati Allah Silan Mudar')
add('Et-Tevbe, 71 · odnosi i djela','Dio ajeta',89,part1,
    'vjernici vjernice prijatelji dobra djela nevaljalih odvraćaju molitvu obavljaju zekat daju Allahu Poslaniku Njegovu pokoravaju')
add('Et-Tevbe, 71 · milost i Allahova svojstva','Dio ajeta',89,part2,
    'Allah smilovati Silan Mudar')
add('Dova za uputu i bogobojaznost','Dova iz hadisa',89,
    'Allahu dragi, ja Te molim da mi podariš pravu uputu, istinsku bogobojaznost, pravu čednost i neovisnost od ljudi.',
    'Allahu Te podariš uputu istinsku bogobojaznost čednost neovisnost ljudi')
add('Vjera je savjet','Hadis',89,'Vjera je savjet.','Vjera savjet')
def clean(w):return re.sub(r'^[^\w]+|[^\w]+$','',w)
spec=[];extra=[]
for e in exercises:
    remaining=list(range(len(e['parts'])));indices=[]
    for w in e['clozeWords']:
        i=next((i for i in remaining if clean(e['parts'][i])==w),None)
        assert i is not None,(e['title'],w)
        indices.append(i);remaining.remove(i)
    assert 2<=len(indices)<=15
    spec.append(sorted(indices))
    extra.append(list(dict.fromkeys(e['parts'][i] for i in remaining if len(clean(e['parts'][i]))>=4))[:3])
assert len(exercises)==9
lesson=dict(id=ID,title='Kako biti moralan',pages='88–89',questions=questions,exercises=exercises,competencies=[],
    focus='30 pitanja · iskrenost, odsustvo obmane i zavisti, Et-Tevbe 71, dova i primjena morala.',
    notes=[
        ['Primjeri praktične moralnosti · str. 88','Abdullah ibn Amr želi upoznati moralnost čovjeka kojeg je Poslanik tri puta najavio kao stanovnika Dženneta. Boravi kod njega tri dana i tri noći. Primjećuje spominjanje i veličanje Allaha te govor o dobrim i lijepim temama.'],
        ['Tajna uspjeha · str. 89','Abdullah priznaje da nije bilo svađe s ocem i objašnjava stvarni razlog dolaska. Domaćin nema neiskrenosti ni obmane prema ijednom muslimanu i ne zavidi na dobru koje je Allah nekome podario. Abdullah prepoznaje koliko je teško ustrajati u toj vrijednosti.'],
        ['Razgovor i samoanaliza · str. 89','Razmotri svoje moralne vrijednosti i način da ih razvijaš. O odgovorima razgovaraj s nastavnikom, vršnjacima i roditeljima; uporedi odgovore i podijeli iskustva.'],
        ['Zapamti i primijeni · Et-Tevbe, 71',part1+' '+part2],
        ['Naučimo dovu · str. 89',' '.join(exercises[-2]['parts'])],
        ['Izaberi zadaću · str. 89','Razmisli o praktičnoj primjeni hadisa „Vjera je savjet”. Identificiraj primjere nemoralnosti i analiziraj omiljenu pjesmu ili film iz perspektive morala. Uradi moralno djelo, zapiši osjećanja i podijeli iskustvo s vršnjacima.'],
    ],note='Izvor: udžbenik, štampane stranice 88–89. Riječi domaćina i Abdullaha jasno su odvojene od Poslanikovih riječi. Allahova svojstva Silan i Mudar pišu se velikim slovom prema dogovorenom pravilu. Nema zasebnog pojmovnika ni rubrike „Saznajmo o drugima”.')
(ROOT/'data/lesson-23.js').write_text('/* Kako biti moralan · str. 88–89. */\nVQ_LESSON_DATA.push('+json.dumps(dict(lesson=lesson,spec=spec,extra=extra),ensure_ascii=False,indent=2)+');\n',encoding='utf-8')
print('Lekcija 23: 30 pitanja i po 9 vježbi slaganja i dopunjavanja.')

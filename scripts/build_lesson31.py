"""Pjesma o Bosni — zasebna oblast, štampana stranica 118."""
from lesson_builder import build
ROWS='''118|Razgovor o pjesmi|Kome je posvećena „Pjesma o Bosni”?|Bosni.|Samo jednom gradu bez imenovanja domovine.|Isključivo jednom historijskom vladaru.|Samo putniku koji prolazi kroz čaršiju.
118|Prirodne ljepote|Koji motivi preovladavaju u početnim opisima Bosne?|Plavetno nebo, proljetno cvijeće, mirisna trava i bistri izvori.|Gradske tvrđave i oružje.|Samo zanatske radnje i trgovi.|Pustinje i suhi izvori.
118|Prirodne ljepote|Kakva je trava, a kakvi su izvori u pjesmi?|Trava je mehka i mirisna, a izvori bistri.|Trava je suha, a izvori mutni.|Trava je bodljikava, a izvori presušeni.|Ni trava ni izvori nisu spomenuti.
118|Zemlja iz sna|Šta Bosna znači lirskom glasu u stihu „Tamo je zemlja iz mog sna”?|Voljenu i željenu zemlju s kojom je duboko povezan.|Nepoznato mjesto prema kojem je ravnodušan.|Samo prolaznu stanicu bez značaja.|Mjesto kojeg se želi odreći.
118|Osjećanja|Koja osjećanja prema Bosni najjasnije izražava pjesma?|Ljubav, privrženost i čežnju.|Zavist i prezir.|Ravnodušnost i dosadu.|Isključivo strah bez ljubavi.
118|Refren|Kako se veza s Bosnom mijenja sa starenjem prema refrenu?|Postaje sve snažnija: „Više sam s njom”.|Potpuno nestaje.|Zamjenjuje je ravnodušnost.|Ostaje vezana samo za jednu uspomenu bez novih osjećanja.
118|Pjesnička slika|S čim je povezana slika ljubavi koja „gori kao plam”?|Sa snagom i toplinom ljubavi prema Bosni.|S doslovnim opisom požara u gradu.|S nestankom svih izvora.|S hladnoćom i odsustvom osjećanja.
118|Želja za povratkom|Šta izražava želja „Do nje bi s vjetrom letjela”?|Snažnu želju da se premosti udaljenost i stigne voljenoj Bosni.|Plan gradnje aviona opisan tehničkim podacima.|Želju da se zauvijek zaboravi Bosna.|Odluku da se prekine svaka veza s domovinom.
118|Zora i srce|Šta se želi postići buđenjem u sabah-zoru u navedenim stihovima?|Da srce ugrije.|Da se ugasi svaka uspomena.|Da se sakriju svi izvori.|Da se prestane pjevati o Bosni.
118|Daljina i čežnja|Kako lirski glas doziva Bosnu uprkos velikoj daljini?|Srcem i pjesmom, iz čežnje.|Samo opisom trgovačkih puteva.|Isključivo nabrajanjem građevina.|Ravnodušnom šutnjom bez osjećanja.
118|Ponavljanje refrena|Šta ponavljanje stihova o ljubavi naglašava?|Trajnost i snagu povezanosti s Bosnom.|Promjenu teme na vojnu historiju.|Da su početni opisi prirode nevažni.|Da se ljubav zamjenjuje ljutnjom.
118|Razgovor o pjesmi|Kako prema zadatku treba objasniti osjećanja iskazana prema Bosni?|Potkrijepiti ih stihovima iz pjesme.|Navesti proizvoljne podatke kojih nema u pjesmi.|Odgovoriti samo imenom nepoznatog autora.|Izostaviti tekst i govoriti samo o drugim državama.'''
stanzas=[
 ('Nebo i behar','Tamo je nebo plavetno, Sjajem se preljeva Behari cvijeće, proljetno Zlatom se zaljeva','nebo plavetno Sjajem preljeva Behari cvijeće proljetno Zlatom zaljeva'),
 ('Trava, izvori i zemlja iz sna','Trava je mehka, mirisna Bistri su izvori Tamo je zemlja iz mog sna Srce mi govori','Trava mehka mirisna Bistri izvori zemlja sna Srce govori'),
 ('Refren · ljubav s godinama','Hej ljubav žari se U oku mom Što više stari se, Više sam s njom','ljubav žari oku stari Više njom'),
 ('Refren · ljubav kao plam','Hej ljubav žari se, gori kao plam U mom srcu rado njoj Pjesmu zapjevam.','ljubav žari gori plam srcu Pjesmu zapjevam'),
 ('Želja i sabah-zora','Do nje bi s vjetrom letjela Samo da umijem! I sabah zorom budila Da srce ugrije','vjetrom letjela umijem sabah zorom budila srce ugrije'),
 ('Čežnja i daljina','Noću od čežnje goleme Pjesmu joj zapjevam Ove daljine goleme Srcem je dozivam','Noću čežnje goleme Pjesmu zapjevam daljine Srcem dozivam')]
texts=[(title,'Pjesma','Pjesma o Bosni; str. 118',text,words) for title,text,words in stanzas]
full=' '.join(s[1] for s in stanzas)+' '+stanzas[2][1]+' '+stanzas[3][1]
texts.append(('Pjesma o Bosni · cijeli tekst','Pjesma','Udžbenik, str. 118',full,'plavetno Behari mirisna izvori zemlja sna ljubav plam vjetrom letjela sabah srce čežnje daljine dozivam'))
build(31,'pjesma-o-bosni','Pjesma o Bosni','118',ROWS,texts,[
 ['Zasebna oblast · 12 pitanja','Pitanja se odnose na opis prirode, ljubav prema Bosni, čežnju, udaljenost i značenje ponovljenog refrena. Kratka pjesma ne zahtijeva 20 pitanja.'],
 ['Priroda i osjećanja','Plavetno nebo, behar, mehka mirisna trava i bistri izvori stvaraju sliku voljene zemlje. Srce i zemlja iz sna izražavaju pripadnost. Ljubav se poredi s plamenom, a čežnja podstiče želju za povratkom.'],
 ['Razgovor i ponavljanje','Izdvoji stihove koji opisuju Bosnu i njima potkrijepi tumačenje osjećanja. Refren se ponavlja i naglašava povezanost koja jača s godinama. Možeš vježbati šest različitih četverostiha ili cijeli tekst s ponovljenim refrenom.']],note='Izvor: štampana str. 118. Autor nije naveden na ovoj stranici i njegovo ime se ne ispituje. Nema pojmovnika, ajeta, hadisa ni dova; svih sedam tekstova označeno je kao pjesma. Sačuvane su izvorne riječi i velika slova na počecima stihova; razmaci zamjenjuju prijelome redova radi slaganja riječ po riječ.')

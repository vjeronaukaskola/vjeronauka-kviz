const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {createHash}=require('node:crypto');
const VQ=require('../js/core.js');
const P=require('../js/progress.js');
const raw=vm.runInNewContext(['init.js',...fs.readdirSync(path.join(__dirname,'../data')).filter(f=>/^lesson-\d+\.js$/.test(f)).sort(),'lessons.js'].map(p=>fs.readFileSync(path.join(__dirname,'../data',p),'utf8')).join('\n')+'\n;({lessons,clozeSpecs,clozeExtras})');
const {lessons,clozeSpecs,clozeExtras}=JSON.parse(JSON.stringify(raw));
function fresh(l){return {...VQ.createAttempt(l),exercisePosition:0,exerciseStates:l.exercises.map(e=>({bank:e.parts.map((_,i)=>i),chosen:[],selected:null,solved:false,revealed:false,checked:false,bad:false,feedback:""})),clozePosition:0,clozeStates:l.exercises.map(()=>null)}}
const l=lessons[0];

test('Moralnost u životu: četiri nova pojma, 40 pitanja i 16 tekstova',()=>{
  const n=lessons[21];assert.equal(n.id,'moralnost-u-zivotu');assert.equal(n.questions.length,40);
  assert.equal(n.questions.filter(q=>q.afterIntro).length,34);assert.equal(n.exercises.length,16);
  for(const term of ['moral','ahlak','sira','serbez'])assert.ok(n.questions.some(q=>q.section==='Nauči nove pojmove'&&q.q.toLowerCase().includes(term)));
  assert.equal(n.tables[0].rows.length,4);
  const dova=n.exercises.at(-1);assert.equal(dova.kind,'Dova iz hadisa');
  assert.equal(dova.parts.filter(w=>w==='Ti').length,2);
  assert.ok(dova.parts.includes('beskorisnog'));assert.ok(dova.parts.includes('nepokornog'));
  assert.ok(dova.parts.includes('nezasite'));assert.ok(dova.parts.includes('dove'));
});

test('Posljedice griješenja: 50 pitanja, potpuna tabela, dova, hadisi i pojmovnik',()=>{
  const n=lessons[20];assert.equal(n.id,'posljedice-grijesenja');assert.equal(n.questions.length,50);
  assert.equal(n.exercises.length,33);assert.equal(n.questions.filter(q=>q.afterIntro).length,46);
  assert.deepEqual(n.tables.map(t=>t.rows.length),[5,5]);
  assert.equal(n.exercises.filter(e=>e.kind==='Hadis').length,13);
  assert.equal(n.exercises.filter(e=>e.kind==='Dova').length,6);
  assert.equal(n.questions.filter(q=>q.section==='Saznajmo o drugima').length,7);
  for(const term of ['teolog','rabin','Mesija'])assert.ok(n.questions.some(q=>q.section==='Nauči nove pojmove'&&q.q.toLowerCase().includes(term.toLowerCase())));
  for(const e of n.exercises)assert.ok(e.parts.every(w=>w&&!/\s/.test(w)));
  const full=n.exercises.findIndex(e=>e.title==='Dova · cijeli tekst');
  assert.equal(clozeSpecs[20][full].length,15);
  assert.ok(n.exercises[full].parts.includes('Te'));
  assert.ok(n.exercises[full].parts.includes('Tebi'));
});
test('Svi nastavni podaci i ID-evi',()=>assert.deepEqual(VQ.validateData(lessons,clozeSpecs,clozeExtras),{lessons:34,questions:1433,exercises:520,cloze:520,ids:2507}));
test('Prethodne 33 lekcije nisu promijenjene dodavanjem završne lekcije',()=>{
 for(const [file,hash] of Object.entries(require('./fixtures/lessons01-33-hashes.json')))assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Ibadet: sve cjeline, 40 pitanja, 16 tekstova i potpuna dova',()=>{
 const n=lessons[33];assert.equal(n.id,'ibadet-u-odabranim-danima-i-nocima');assert.equal(n.questions.length,40);assert.equal(n.exercises.length,16);
 assert.deepEqual([...new Set(n.questions.map(q=>q.page))],[134,135,136,137]);assert.equal(n.questions.filter(q=>q.afterIntro).length,37);
 for(const section of ['Učenje Kur’ana','Namaz','Dobrovoljni post','Sadaka','Zikr','Islamski način življenja','Dosljednost u izvršavanju obaveza','Dova','Tradicija Bošnjaka','Uradi pokaži','Izaberi zadaću'])assert.ok(n.questions.some(q=>q.section===section),section);
 assert.equal(n.exercises.filter(e=>e.kind==='Ajet').length,3);assert.equal(n.exercises.filter(e=>e.kind==='Dova').length,1);
 assert.equal(n.exercises[13].parts.join(' '),'Gospodaru moj, zaista si Ti Onaj Koji prašta, voliš praštanje, pa oprosti mi.');
 assert.equal(n.exercises[10].parts.join(' '),'Najbolji od vas je onaj koji je najboljeg ponašanja!');
 for(const [idx,word] of [[0,'Svoje'],[7,'Svojim'],[8,'Svoju'],[9,'Ga!'],[11,'Njegov']])assert.ok(n.exercises[idx].parts.includes(word));
 assert.ok(n.exercises.every(e=>!e.parts.join(' ').includes('???')));assert.equal(clozeSpecs[33][8].length,15);assert.equal(clozeSpecs[33][10].length,3);
 for(const spec of clozeSpecs[33])assert.ok(spec.length>=2&&spec.length<=15);
 assert.equal(n.questions.filter(q=>q.section.startsWith('Lijepo je znati')).length,3);
});
test('Svih 32 prethodne lekcije ostaju identične',()=>{
 for(const [file,hash] of Object.entries(require('./fixtures/lessons01-32-hashes.json')))assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Mubarek vremena: sve stranice, dani, noći, druge religije i citati',()=>{
 const n=lessons[32];assert.equal(n.id,'mubarek-dani-i-noci');assert.equal(n.questions.length,101);assert.equal(n.exercises.length,27);
 assert.deepEqual([...new Set(n.questions.map(q=>q.page))],[126,127,128,129,130,131,132,133]);
 for(const term of ['petak','ponedjeljak','ašura','mevlud','ramazan','bedr','arefat','kurban','hidžretsk','regaib','miradž','berat','kadr','božić','uskrs','hanuka','hamiša','pasha','jom kipur','roš hašena','sabat','nafil'])assert.ok(n.questions.some(q=>(q.q+' '+q.section+' '+q.opts[q.correct]).toLowerCase().includes(term)),term);
 assert.deepEqual(n.tables.map(t=>t.rows.length),[9,4]);
 assert.equal(n.exercises.filter(e=>e.kind==='Ajet').length,5);assert.equal(n.exercises.filter(e=>e.kind==='Hadiski navod iz udžbenika').length,11);
 assert.equal(n.exercises[12].parts.join(' '),'Sudbinu ne može izmijeniti ništa osim dove.');
 assert.equal(clozeSpecs[32][15].length,15);assert.ok(n.exercises[11].parts.includes('Onaj'));assert.ok(n.exercises[11].parts.includes('Svoga'));
 for(const spec of clozeSpecs[32])assert.ok(spec.length>=2&&spec.length<=15);
 assert.ok(n.notes.some(([title])=>title==='Napomene uz nepreciznosti izvora'));
});

// Otisak izvornog sadržaja: main 49ea98a99208a40d961975a70c04c54586d222a7.
// Mijenjati samo nakon odobrene izmjene gradiva, nikada radi utišavanja testa.
function canonicalContent(value){
  if(Array.isArray(value))return value.map(canonicalContent);
  if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort()
    .filter(key=>!['id','clozeId'].includes(key)).map(key=>[key,canonicalContent(value[key])]));
  return value;
}
const digest=value=>createHash('sha256').update(JSON.stringify(value)).digest('hex');
test('Sve formulacije, objašnjenja, izvori i dopune odgovaraju izvornom sadržaju',()=>{
  assert.equal(digest(canonicalContent({lessons:lessons.slice(0,20),clozeSpecs:clozeSpecs.slice(0,20),clozeExtras:clozeExtras.slice(0,20)})),
    '7f8ec611d4174c10ff2037924c7669a78ea5f727eff5440fe4a405a7d29cdfc7');
  for(const specs of clozeSpecs)for(const words of specs)assert.ok(words.length>=2&&words.length<=15);
});
test('Trajni ID-evi ostaju isti kao u verziji 2.0 (0d56eb3)',()=>{
  const ids=lessons.slice(0,20).map(l=>({id:l.id,questions:l.questions.map(q=>q.id),
    exercises:l.exercises.map(e=>[e.id,e.clozeId])}));
  assert.equal(digest(ids),'85d255037c894d29d8a545fe2520d8436863d16281bab85b63484f563c2bcad5');
});
test('Nasumični redoslijed i bodovanje',()=>{const s=VQ.createAttempt(l,'random',null,()=>0.2),qs=VQ.questionsFor(l,s);assert.equal(new Set(s.order).size,l.questions.length);qs.forEach((q,i)=>{assert.equal(new Set(s.optionOrders[i]).size,4);s.answers[i]=q.correct;s.checked[i]=true});assert.equal(VQ.score(l,s).correct,l.questions.length)});
test('Ponavljanje samo pogrešnih',()=>{const s=VQ.createAttempt(l),m={};s.answers[0]=(l.questions[0].correct+1)%4;s.checked[0]=true;VQ.record(l,s,m,0);const retry=VQ.createAttempt(l,'wrong',VQ.wrongIds(l,m));assert.deepEqual(retry.order,[l.questions[0].id]);retry.answers[0]=l.questions[0].correct;retry.checked[0]=true;VQ.record(l,retry,m,0);assert.deepEqual(VQ.wrongIds(l,m),[])});
test('Pohrana i nastavak',()=>{const states=lessons.map(fresh),m={};Object.assign(states[0],VQ.createAttempt(l,'random',null,()=>0.3));states[0].position=3;states[0].answers[3]=2;states[0].exerciseStates[0].bank.shift();states[0].exerciseStates[0].chosen.push(0);let value;const storage={setItem(k,v){value=v},getItem(){return value}};assert.ok(VQ.safeWrite(storage,'x',VQ.snapshot(lessons,states,m,{lessonId:l.id,screen:'practice'})));const restored=VQ.restore(lessons,VQ.safeRead(storage,'x'),fresh,clozeSpecs,clozeExtras);assert.deepEqual(restored.states[0],states[0]);assert.equal(restored.last.screen,'practice')});
test('Neispravna i blokirana pohrana',()=>{assert.equal(VQ.safeRead({getItem(){return '{'}},'x'),null);assert.equal(VQ.safeWrite({setItem(){throw Error('blocked')}},'x',{}),false);const restored=VQ.restore(lessons,{version:2,lessons:{[l.id]:{order:['invalid']}}},fresh,clozeSpecs,clozeExtras);assert.equal(restored.states[0].order.length,l.questions.length)});
test('Statistika samo provjerenih odgovora',()=>{const states=lessons.map(fresh),m={};states[0].answers[0]=l.questions[0].correct;assert.equal(VQ.summarize(lessons,states,m).checked,0);states[0].checked[0]=true;VQ.record(l,states[0],m,0);assert.equal(VQ.summarize(lessons,states,m).correct,1)});

test('Djelimičan nasumični kviz ne boduje prazne ni neprovjerene odgovore kao greške',()=>{
  const s=VQ.createAttempt(l,'random',null,()=>.37),qs=VQ.questionsFor(l,s);
  s.answers[0]=qs[0].correct;s.checked[0]=true;
  s.answers[1]=(qs[1].correct+1)%4;s.checked[1]=true;
  s.answers[2]=(qs[2].correct+1)%4;
  assert.deepEqual(VQ.score(l,s),{total:30,checked:2,correct:1,wrong:1});
  const states=lessons.map(fresh),m={};states[0]=Object.assign(states[0],s);
  s.checked.forEach((checked,i)=>{if(checked)VQ.record(l,s,m,i)});
  assert.deepEqual(VQ.wrongIds(l,m),[qs[1].id]);
  const totals=VQ.summarize(lessons,states,m);
  assert.equal(totals.total-totals.checked,lessons.reduce((sum,item)=>sum+item.questions.length,0)-2);
  assert.equal(totals.wrong,1);
});

test('Napredak 2.0.1 zadržava nasumični pokušaj, vježbe, historiju i najbolje rezultate',()=>{
  const saved=JSON.parse(fs.readFileSync(path.join(__dirname,'fixtures/progress-2.0.1.json'),'utf8'));
  const r=VQ.restore(lessons,saved,fresh,clozeSpecs,clozeExtras),s=r.states[0],old=saved.lessons[l.id];
  for(const key of ['order','optionOrders','answers','checked','position','exerciseStates','clozeStates'])assert.deepEqual(s[key],old[key]);
  assert.deepEqual({...r.mastery},saved.mastery);
  assert.deepEqual(r.last,saved.last);
  assert.deepEqual(VQ.score(l,s),{total:30,checked:2,correct:1,wrong:1});
  const extra=P.metadata(lessons,saved,r.states);
  assert.deepEqual(extra.history,saved.extra.history);
  assert.equal(extra.attempts[l.id],saved.extra.attempts[l.id]);
  assert.equal(extra.board,true);
  assert.equal(P.best(extra.history,l.id,l.questions.length),.9);
  assert.equal(r.states[20].answers.length,50);
  assert.ok(r.states[20].answers.every(a=>a===null));
  const again=VQ.restore(lessons,JSON.parse(JSON.stringify({...VQ.snapshot(lessons,r.states,r.mastery,r.last),extra})),fresh,clozeSpecs,clozeExtras);
  assert.deepEqual(again.states,r.states);
});

 test('Kako biti moralan: izvori, 30 pitanja i 9 tekstova',()=>{
 const n=lessons[22];assert.equal(n.id,'kako-biti-moralan');assert.equal(n.questions.length,30);
 assert.equal(n.questions.filter(q=>q.afterIntro).length,22);assert.equal(n.exercises.length,9);
 assert.equal(clozeSpecs[22][4].length,15);assert.equal(clozeSpecs[22][8].length,2);
 assert.ok(n.exercises[7].parts.includes('Te'));
 for(const w of ['uputu,','bogobojaznost,','čednost','neovisnost'])assert.ok(n.exercises[7].parts.includes(w));
 assert.ok(n.questions.some(q=>q.section==='Et-Tevbe, 71'));
 });

test('Odjeća, moral i osjećanja: tabele i sve rubrike',()=>{
 const n=lessons[23];assert.equal(n.id,'odjeca-moral-i-osjecanja');assert.equal(n.questions.length,40);
 assert.equal(n.questions.filter(q=>q.afterIntro).length,32);
 assert.equal(n.questions.filter(q=>q.section.startsWith('Saznajmo o drugima')).length,19);
 assert.deepEqual(n.tables.map(t=>t.rows.length),[7,5]);assert.equal(n.exercises.length,18);
 assert.equal(n.exercises.filter(e=>e.kind==='Navod iz Dekaloga').length,10);
 for(const word of ['Tebi','Ti','Te'])assert.ok(n.exercises[3].parts.includes(word));
 assert.equal(clozeSpecs[23][17].length,15);
});

test('Medinska zajednica: obje tabele i cetiri hadisa',()=>{
 const n=lessons[24];assert.equal(n.id,'razvoj-zajednice-muslimana');assert.equal(n.questions.length,40);
 assert.equal(n.questions.filter(q=>q.afterIntro).length,33);assert.deepEqual(n.tables.map(t=>t.rows.length),[10,15]);
 assert.equal(n.exercises.length,6);assert.equal(n.exercises.filter(e=>e.kind==='Hadis').length,4);
 for(const term of ['muhadžiri','ensarije','nasihat'])assert.ok(n.questions.some(q=>q.q.toLowerCase().includes(term)));
 for(const row of n.tables[1].rows)assert.ok(n.questions.some(q=>[q.q,...q.opts].join(' ').toLowerCase().includes(row[0])));
 assert.ok(n.tables[0].rows[5][1].includes('nisu usaglašeni'));
});


test('Prvih 25 lekcija ostaje identično prije dodavanja str. 97–106',()=>{
 const hashes=require('./fixtures/lessons01-25-hashes.json');
 for(const [file,hash] of Object.entries(hashes)) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Lekcije 26–28: svi novi pojmovi, tekstovi i tabela',()=>{
 const [a,b,c]=lessons.slice(25);
 assert.deepEqual([a.questions.length,b.questions.length,c.questions.length],[20,40,40]);
 assert.deepEqual([a.exercises.length,b.exercises.length,c.exercises.length],[5,10,8]);
 for(const term of ['gaflet','bajrak','tufan','sfera','harf']) assert.ok(a.questions.some(q=>q.section==='Nauči nove pojmove'&&q.q.toLowerCase().includes(term)));
 for(const term of ['šejhu-l-islam','ulema-medžlis','rijaset','statut','mearifski','reisu-l-ulema','naibu-reis','muftija']) assert.ok(c.questions.some(q=>q.section==='Nauči nove pojmove'&&q.q.toLowerCase().includes(term)));
 assert.equal(c.tables[0].rows.length,5);assert.equal(c.tables[0].headers.length,4);
 assert.equal(b.exercises.filter(e=>e.kind==='Hadis').length,4);
 assert.equal(b.exercises.filter(e=>e.kind==='Ajet').length,2);
 assert.equal(b.exercises.filter(e=>e.kind==='Dova').length,4);
 assert.ok(b.exercises.at(-1).parts.includes('Ti'));assert.ok(b.exercises.at(-1).parts.includes('Milostiv!'));
 assert.ok(c.exercises.every(e=>e.kind==='Pojam iz udžbenika'));
 assert.equal(clozeSpecs[25].at(-1).length,15);
 for(const lesson of [a,b,c]) for(const e of lesson.exercises) assert.ok(e.parts.every(w=>w&&!/\s/.test(w)));
});


test('Svih 28 prethodnih lekcija ostaje identično',()=>{
 for(const [file,hash] of Object.entries(require('./fixtures/lessons01-28-hashes.json'))) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Islamska zajednica danas: 80 pitanja, sve rubrike i 15 vježbi',()=>{
 const n=lessons[28];assert.equal(n.id,'islamska-zajednica-danas');assert.equal(n.questions.length,80);
 assert.deepEqual([...new Set(n.questions.map(q=>q.page))],[107,108,109,110,111,112,113]);
 assert.ok(n.questions.filter(q=>q.page>=110).length>40);
 for(const term of ['urbanizam','varoš','šeher','vakufnama']) assert.ok(n.questions.some(q=>q.section==='Učimo nove pojmove'&&q.q.toLowerCase().includes(term)));
 assert.equal(n.questions.filter(q=>q.section==='Lijepo je znati · suživot').length,3);
 assert.ok(n.questions.some(q=>q.opts[q.correct].includes('Pravoslavnu, katoličku, jevrejsku')));
 assert.equal(n.exercises.length,15);assert.equal(n.exercises.filter(e=>e.kind==='Hadis').length,2);assert.equal(n.exercises.filter(e=>e.kind==='Ajet').length,1);
 assert.equal(n.exercises[0].parts.join(' '),'Allah neće ujediniti moj Ummet na zabludi, Allahova ruka je sa džematom.');
 assert.equal(n.exercises[3].parts.join(' '),'Nećete zaslužiti nagradu sve dok ne udijelite dio od onoga što vam je najdraže; a bilo šta vi udijelili Allah će sigurno za to znati.');
 assert.equal(n.exercises[6].parts.join(' '),'Kad čovjek umre, prestaju sva njegova dobra djela osim u tri slučaja: od trajne sadake, od znanja koje je ostavio pa se njime koriste ljudi i od hairli djeteta koje se moli za njega.');
 assert.equal(clozeSpecs[28][6].length,15);
 for(const spec of clozeSpecs[28]) assert.ok(spec.length>=2&&spec.length<=15);
 assert.deepEqual(n.tables.map(t=>t.rows.length),[9,5]);
 assert.ok(n.notes[0][1].includes('ne na provjeru važećih propisa'));
});


test('Svih 29 prethodnih lekcija ostaje identično',()=>{
 for(const [file,hash] of Object.entries(require('./fixtures/lessons01-29-hashes.json'))) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Šeheri: 60 pitanja, svi dijelovi, suživot, hadis i deset tekstova',()=>{
 const n=lessons[29];assert.equal(n.id,'seheri-u-bosni-i-hercegovini');assert.equal(n.questions.length,60);
 assert.deepEqual([...new Set(n.questions.map(q=>q.page))],[114,115,116,117]);
 assert.equal(n.questions.filter(q=>q.afterIntro).length,57);
 for(const term of ['čikme','šadrvani','muvekithana','muvekit','tavafu-l-kudum','telali']) assert.ok(n.questions.some(q=>(q.q+' '+q.section).toLowerCase().includes(term)));
 assert.ok(n.questions.some(q=>q.opts[q.correct].includes('katoličkih')));
 assert.ok(n.questions.some(q=>q.opts[q.correct].includes('jevrejsku')));
 assert.ok(n.questions.some(q=>q.q.includes('pravoslavnih')));
 assert.equal(n.exercises.length,10);assert.equal(n.exercises.filter(e=>e.kind==='Hadis').length,1);
 assert.equal(n.exercises[0].parts.join(' '),'Allahov Poslanik, sallallahu ‘alejhi ve sellem, bi po povratku s nekog puta prvo otišao u mesdžid i klanjao dva rekata...');
 assert.equal(clozeSpecs[29][0].length,10);
 for(const spec of clozeSpecs[29]) assert.ok(spec.length>=2&&spec.length<=15);
 assert.deepEqual(n.tables.map(t=>t.rows.length),[8,6]);
 assert.ok(n.notes.at(-1)[1].includes('ne zadaje se njihovo sabiranje'));
});


test('Svih 30 prethodnih lekcija ostaje identično',()=>{
 for(const [file,hash] of Object.entries(require('./fixtures/lessons01-30-hashes.json'))) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(__dirname,'../data',file),'utf8').replace(/\r\n/g,'\n')).digest('hex'),hash,file);
});
test('Pjesma o Bosni: zasebna oblast, 12 pitanja i cjelovita pjesma',()=>{
 const n=lessons[30];assert.equal(n.id,'pjesma-o-bosni');assert.equal(n.pages,'118');assert.equal(n.questions.length,12);assert.equal(n.exercises.length,7);
 assert.ok(n.exercises.every(e=>e.kind==='Pjesma'));assert.ok(n.questions.every(q=>q.page===118));
 const whole=n.exercises.at(-1).parts.join(' ');assert.equal(whole,n.exercises.slice(0,6).map(e=>e.parts.join(' ')).join(' ')+' '+n.exercises[2].parts.join(' ')+' '+n.exercises[3].parts.join(' '));
 assert.equal(clozeSpecs[30][6].length,15);
});
test('Objekti iz duhovnosti: 80 pitanja, sve rubrike, dove i pojmovi',()=>{
 const n=lessons[31];assert.equal(n.id,'objekti-nastali-iz-duhovnosti');assert.equal(n.questions.length,80);assert.equal(n.exercises.length,20);
 assert.deepEqual([...new Set(n.questions.map(q=>q.page))],[119,120,121,122,123,124,125]);
 for(const term of ['hairli','ćerpić','kanat','sofa','stalaktit'])assert.ok(n.questions.some(q=>q.section==='Učimo nove pojmove'&&q.q.toLowerCase().includes(term)));
 assert.equal(n.exercises.filter(e=>e.kind==='Dova').length,8);
 assert.equal(n.exercises[0].parts.join(' '),'Allahove džamije grade oni koji u Allaha i u onaj svijet vjeruju i koji namaz obavljaju i zekat daju i koji se nikoga osim Allaha ne boje; oni su, nadati se je, na pravom putu.');
 assert.equal(n.exercises[4].parts.join(' '),'Ko sagradi džamiju, makar kao gnijezdo čaplje, Allah će mu sagraditi kuću u Džennetu!');
 assert.equal(n.exercises[7].parts.join(' '),'ALLAHUME FTAH-LI EBVABE RAHMETIKE.');
 assert.equal(n.exercises[9].parts.join(' '),'ALLAHUME INNI ESELUKE MIN FADILIKE.');
 assert.equal(n.exercises[12].parts.filter(w=>w==='Tebe'||w==='Tebe.').length,2);
 assert.ok(n.exercises[14].parts.includes('Svoj'));assert.equal(clozeSpecs[31][7].length,2);
 assert.ok(n.questions.filter(q=>q.section==='Nizamije').length>=7);assert.deepEqual(n.tables.map(t=>t.rows.length),[4,4]);
 for(const specs of [clozeSpecs[30],clozeSpecs[31]])for(const spec of specs)assert.ok(spec.length>=2&&spec.length<=15);
});

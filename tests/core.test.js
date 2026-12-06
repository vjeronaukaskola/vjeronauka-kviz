const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const {createHash}=require('node:crypto');
const VQ=require('../js/core.js');
const raw=vm.runInNewContext(['init.js',...Array.from({length:20},(_,i)=>'lesson-'+String(i+1).padStart(2,'0')+'.js'),'lessons.js'].map(p=>fs.readFileSync(path.join(__dirname,'../data',p),'utf8')).join('\n')+'\n;({lessons,clozeSpecs,clozeExtras})');
const {lessons,clozeSpecs,clozeExtras}=JSON.parse(JSON.stringify(raw));
function fresh(l){return {...VQ.createAttempt(l),exercisePosition:0,exerciseStates:l.exercises.map(e=>({bank:e.parts.map((_,i)=>i),chosen:[],selected:null,solved:false,revealed:false,checked:false,bad:false,feedback:""})),clozePosition:0,clozeStates:l.exercises.map(()=>null)}}
const l=lessons[0];
test('Svi nastavni podaci i ID-evi',()=>assert.deepEqual(VQ.validateData(lessons,clozeSpecs,clozeExtras),{lessons:20,questions:760,exercises:320,cloze:320,ids:1420}));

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
  assert.equal(digest(canonicalContent({lessons,clozeSpecs,clozeExtras})),
    '7f8ec611d4174c10ff2037924c7669a78ea5f727eff5440fe4a405a7d29cdfc7');
  for(const specs of clozeSpecs)for(const words of specs)assert.ok(words.length>=2&&words.length<=15);
});
test('Trajni ID-evi ostaju isti kao u verziji 2.0 (0d56eb3)',()=>{
  const ids=lessons.map(l=>({id:l.id,questions:l.questions.map(q=>q.id),
    exercises:l.exercises.map(e=>[e.id,e.clozeId])}));
  assert.equal(digest(ids),'85d255037c894d29d8a545fe2520d8436863d16281bab85b63484f563c2bcad5');
});
test('Nasumični redoslijed i bodovanje',()=>{const s=VQ.createAttempt(l,'random',null,()=>0.2),qs=VQ.questionsFor(l,s);assert.equal(new Set(s.order).size,l.questions.length);qs.forEach((q,i)=>{assert.equal(new Set(s.optionOrders[i]).size,4);s.answers[i]=q.correct;s.checked[i]=true});assert.equal(VQ.score(l,s).correct,l.questions.length)});
test('Ponavljanje samo pogrešnih',()=>{const s=VQ.createAttempt(l),m={};s.answers[0]=(l.questions[0].correct+1)%4;s.checked[0]=true;VQ.record(l,s,m,0);const retry=VQ.createAttempt(l,'wrong',VQ.wrongIds(l,m));assert.deepEqual(retry.order,[l.questions[0].id]);retry.answers[0]=l.questions[0].correct;retry.checked[0]=true;VQ.record(l,retry,m,0);assert.deepEqual(VQ.wrongIds(l,m),[])});
test('Pohrana i nastavak',()=>{const states=lessons.map(fresh),m={};Object.assign(states[0],VQ.createAttempt(l,'random',null,()=>0.3));states[0].position=3;states[0].answers[3]=2;states[0].exerciseStates[0].bank.shift();states[0].exerciseStates[0].chosen.push(0);let value;const storage={setItem(k,v){value=v},getItem(){return value}};assert.ok(VQ.safeWrite(storage,'x',VQ.snapshot(lessons,states,m,{lessonId:l.id,screen:'practice'})));const restored=VQ.restore(lessons,VQ.safeRead(storage,'x'),fresh,clozeSpecs,clozeExtras);assert.deepEqual(restored.states[0],states[0]);assert.equal(restored.last.screen,'practice')});
test('Neispravna i blokirana pohrana',()=>{assert.equal(VQ.safeRead({getItem(){return '{'}},'x'),null);assert.equal(VQ.safeWrite({setItem(){throw Error('blocked')}},'x',{}),false);const restored=VQ.restore(lessons,{version:2,lessons:{[l.id]:{order:['invalid']}}},fresh,clozeSpecs,clozeExtras);assert.equal(restored.states[0].order.length,l.questions.length)});
test('Statistika samo provjerenih odgovora',()=>{const states=lessons.map(fresh),m={};states[0].answers[0]=l.questions[0].correct;assert.equal(VQ.summarize(lessons,states,m).checked,0);states[0].checked[0]=true;VQ.record(l,states[0],m,0);assert.equal(VQ.summarize(lessons,states,m).correct,1)});

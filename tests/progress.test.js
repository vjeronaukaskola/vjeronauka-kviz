const test=require('node:test');const assert=require('node:assert/strict');const P=require('../js/progress.js');
function store(){const m=new Map();return {get length(){return m.size},key:i=>[...m.keys()][i],getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,v),removeItem:k=>m.delete(k)}}

test('Privremeni kvar dnevnika ne vraća raniji uspjeh i dopušta ponovni upis',async()=>{
  const s=store(),set=s.setItem;let blocked=false;
  s.setItem=(k,v)=>{if(blocked&&k.includes(':journal:'))throw Error('full');set(k,v)};
  const p=P.makeStore(s,'p',null,()=>{});
  await p.persist({version:2,mastery:{a:false}});
  blocked=true;
  const changed={version:2,mastery:{a:true}};
  assert.equal(await p.persist(changed),false);
  assert.equal(await p.persist(changed),false);
  blocked=false;
  assert.equal(await p.persist(changed),true);
  assert.equal(JSON.parse(s.getItem('p')).mastery.a,true);
});

test('Nakon kvara glavne pohrane isti napredak može ponovo biti sačuvan',async()=>{
  const s=store(),set=s.setItem;let blocked=true;
  s.setItem=(k,v)=>{if(blocked&&k==='p')throw Error('full');set(k,v)};
  const p=P.makeStore(s,'p',null,()=>{}),data={version:2,mastery:{a:true}};
  assert.equal(await p.persist(data),false);
  assert.ok(p.recoveries().some(c=>c.value.mastery.a));
  blocked=false;
  assert.equal(await p.persist(data),true);
  assert.equal(JSON.parse(s.getItem('p')).mastery.a,true);
});

test('Najbolji puni rezultat ne prihvata uvezeni kviz sa samo dijelom pitanja',()=>{
  const history=[
    {lessonId:'L',kind:'standard',total:1,checked:1,correct:1},
    {lessonId:'L',kind:'random',total:4,checked:4,correct:3},
    {lessonId:'L',kind:'wrong',total:4,checked:4,correct:4},
    {lessonId:'L',kind:'standard',total:4,checked:2,correct:2}
  ];
  assert.equal(P.best(history,'L',4),.75);
});

test('Brze promjene pod Web Locks čuvaju posljednje stanje',async()=>{
  let queue=Promise.resolve();const locks={request(name,work){queue=queue.then(work);return queue}};
  const s=store(),p=P.makeStore(s,'p',null,()=>{},locks);
  assert.deepEqual(await Promise.all([1,2,3].map(position=>p.persist({version:2,position}))),[true,true,true]);
  assert.equal(JSON.parse(s.getItem('p')).position,3);
  assert.ok(p.recoveries().every(c=>!c.key.includes(':journal:')));
});

test('Raniji upis ne skriva upozorenje o neuspjelom čuvanju novijeg odgovora',async()=>{
  const s=store(),set=s.setItem,notices=[];let blocked=false;
  s.setItem=(k,v)=>{if(blocked&&k.includes(':journal:'))throw Error('full');set(k,v)};
  const p=P.makeStore(s,'p',null,(message,bad)=>notices.push({message,bad}));
  const first=p.persist({version:2,position:1});blocked=true;
  const second=p.persist({version:2,position:2});
  assert.deepEqual(await Promise.all([first,second]),[true,false]);
  assert.equal(notices.at(-1).bad,true);
  assert.equal(JSON.parse(s.getItem('p')).position,1);
});
test('Dvije kartice ne prepisuju napredak; konflikt ima rezervnu kopiju',async()=>{const s=store(),a=P.makeStore(s,'p',null,()=>{}),b=P.makeStore(s,'p',null,()=>{});assert.equal(await a.persist({version:2,mastery:{a:true}}),true);assert.equal(await b.persist({version:2,mastery:{b:true}}),false);assert.deepEqual(JSON.parse(s.getItem('p')).mastery,{a:true});assert.ok(b.recoveries().some(x=>x.value.mastery.b))});
test('Historija ne broji dvaput i najbolji rezultat isključuje ponavljanje grešaka',()=>{const extra={attempts:{L:'id'},history:[]},l={id:'L'},s={kind:'standard',submitted:true};assert.ok(P.addHistory(extra,l,s,{total:4,checked:4,correct:3}));assert.equal(P.addHistory(extra,l,s,{total:4,checked:4,correct:3}),false);extra.attempts.L='retry';P.addHistory(extra,l,{kind:'wrong',submitted:true},{total:1,checked:1,correct:1});assert.equal(P.best(extra.history,'L'),.75)});
test('Oporavak prethodne kopije i očuvanje pri neuspjeloj pohrani',async()=>{const s=store(),a=P.makeStore(s,'p',null,()=>{});await a.persist({version:2,mastery:{a:true}});await a.persist({version:2,mastery:{a:false}});assert.ok(a.recoveries().some(x=>x.value.mastery.a===true));const b=P.makeStore({setItem(){throw Error('full')}},'p',null,()=>{});assert.equal(await b.persist({version:2}),false)});

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const VQ=require('../js/core.js');
const raw=vm.runInNewContext(['init.js',...Array.from({length:20},(_,i)=>'lesson-'+String(i+1).padStart(2,'0')+'.js'),'lessons.js'].map(p=>fs.readFileSync(path.join(__dirname,'../data',p),'utf8')).join('\n')+'\n;({lessons,clozeSpecs,clozeExtras})');
const {lessons,clozeSpecs,clozeExtras}=JSON.parse(JSON.stringify(raw));
function fresh(l){return {...VQ.createAttempt(l),exercisePosition:0,exerciseStates:l.exercises.map(e=>({bank:e.parts.map((_,i)=>i),chosen:[],selected:null,solved:false,revealed:false,checked:false,bad:false,feedback:""})),clozePosition:0,clozeStates:l.exercises.map(()=>null)}}
const l=lessons[0];
test('Svi nastavni podaci i ID-evi',()=>assert.deepEqual(VQ.validateData(lessons,clozeSpecs,clozeExtras),{lessons:20,questions:760,exercises:320,cloze:320,ids:1420}));
test('Nasumični redoslijed i bodovanje',()=>{const s=VQ.createAttempt(l,'random',null,()=>0.2),qs=VQ.questionsFor(l,s);assert.equal(new Set(s.order).size,l.questions.length);qs.forEach((q,i)=>{assert.equal(new Set(s.optionOrders[i]).size,4);s.answers[i]=q.correct;s.checked[i]=true});assert.equal(VQ.score(l,s).correct,l.questions.length)});
test('Ponavljanje samo pogrešnih',()=>{const s=VQ.createAttempt(l),m={};s.answers[0]=(l.questions[0].correct+1)%4;s.checked[0]=true;VQ.record(l,s,m,0);const retry=VQ.createAttempt(l,'wrong',VQ.wrongIds(l,m));assert.deepEqual(retry.order,[l.questions[0].id]);retry.answers[0]=l.questions[0].correct;retry.checked[0]=true;VQ.record(l,retry,m,0);assert.deepEqual(VQ.wrongIds(l,m),[])});
test('Pohrana i nastavak',()=>{const states=lessons.map(fresh),m={};Object.assign(states[0],VQ.createAttempt(l,'random',null,()=>0.3));states[0].position=3;states[0].answers[3]=2;states[0].exerciseStates[0].bank.shift();states[0].exerciseStates[0].chosen.push(0);let value;const storage={setItem(k,v){value=v},getItem(){return value}};assert.ok(VQ.safeWrite(storage,'x',VQ.snapshot(lessons,states,m,{lessonId:l.id,screen:'practice'})));const restored=VQ.restore(lessons,VQ.safeRead(storage,'x'),fresh,clozeSpecs,clozeExtras);assert.deepEqual(restored.states[0],states[0]);assert.equal(restored.last.screen,'practice')});
test('Neispravna i blokirana pohrana',()=>{assert.equal(VQ.safeRead({getItem(){return '{'}},'x'),null);assert.equal(VQ.safeWrite({setItem(){throw Error('blocked')}},'x',{}),false);const restored=VQ.restore(lessons,{version:2,lessons:{[l.id]:{order:['invalid']}}},fresh,clozeSpecs,clozeExtras);assert.equal(restored.states[0].order.length,l.questions.length)});
test('Statistika samo provjerenih odgovora',()=>{const states=lessons.map(fresh),m={};states[0].answers[0]=l.questions[0].correct;assert.equal(VQ.summarize(lessons,states,m).checked,0);states[0].checked[0]=true;VQ.record(l,states[0],m,0);assert.equal(VQ.summarize(lessons,states,m).correct,1)});

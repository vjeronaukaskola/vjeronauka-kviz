const $=id=>document.getElementById(id);
const requestedLesson=new URLSearchParams(location.search).get('lekcija');
const entryLessonIndex=Math.max(0,lessons.findIndex(item=>item.id===requestedLesson));
let lessonIndex=entryLessonIndex,activeScreen='login';
const STORAGE_KEY=VQS.storageKey;
function localStore(){try{return window.localStorage}catch{return null}}
function mixedIndices(length){const values=Array.from({length},(_,i)=>i);for(let i=length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[values[i],values[j]]=[values[j],values[i]];}if(values.every((n,i)=>n===i))values.push(values.shift());return values;}
function newExerciseState(ex){return {bank:mixedIndices(ex.parts.length),chosen:[],solved:false,revealed:false,checked:false,selected:null,feedback:'',bad:false};}
function newLessonState(lesson){return {...VQ.createAttempt(lesson),exercisePosition:0,exerciseStates:lesson.exercises.map(newExerciseState),clozePosition:0,clozeStates:lesson.exercises.map(()=>null)};}
let saved=VQ.safeRead(localStore(),STORAGE_KEY),restored=VQ.restore(lessons,saved,newLessonState,clozeSpecs,clozeExtras),states=restored.states,mastery=restored.mastery,last=restored.last,extra=VQP.metadata(lessons,saved,states);
const persistence=VQP.makeStore(localStore(),STORAGE_KEY,saved,(message,bad)=>{$('storageStatus').textContent=message;$('storageStatus').className=bad?'storage-warning':'';$('progressNotice').textContent=bad?message:'';$('recoverProgress').hidden=!persistence.recoveries().length},navigator.locks);
let initializing=true;
function payload(){return {...VQ.snapshot(lessons,states,mastery,last),extra}}
function applyBoard(){document.documentElement.classList.toggle('board-mode',extra.board);$('boardToggle').setAttribute('aria-pressed',String(extra.board));$('boardToggle').textContent=extra.board?'Obični prikaz':'Pametna tabla'}
$('boardToggle').onclick=()=>{extra.board=!extra.board;applyBoard();saveProgress()};
function downloadProgress(data,name='vjeronauka-napredak.json'){const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)}
$('exportProgress').onclick=()=>downloadProgress(payload());
function loadProgress(data){if(data?.version!==2||!data.lessons||typeof data.lessons!=='object'||!lessons.some(l=>data.lessons[l.id]))throw Error('Datoteka nije kompatibilan napredak kviza.');const next=VQ.restore(lessons,data,newLessonState,clozeSpecs,clozeExtras);states=next.states;mastery=next.mastery;last=next.last;extra=VQP.metadata(lessons,data,states);lessonIndex=0;applyBoard();show('login')}
$('importProgress').onchange=async()=>{const file=$('importProgress').files[0];$('importProgress').value='';if(!file)return;try{if(file.size>5000000)throw Error('Datoteka je prevelika.');const data=JSON.parse(await file.text());if(data?.version!==2||!data.lessons||!lessons.some(l=>data.lessons[l.id]))throw Error('Datoteka nije kompatibilan napredak kviza.');if(!window.confirm('Uvezeni napredak zamijenit će trenutni. Prije nastavka preuzmi sigurnosnu kopiju trenutnog napretka. Nastaviti?'))return;downloadProgress(payload(),'vjeronauka-prije-uvoza.json');await persistence.persist(payload());persistence.resetExpected();loadProgress(data);await saveProgress();$('progressNotice').textContent='Napredak uvezen; provjeri stanje pohrane.'}catch(e){$('progressNotice').textContent='Uvoz nije uspio: '+e.message}};
$('recoverProgress').onclick=()=>{const copies=persistence.recoveries();if(!copies.length)return;const choice=window.prompt('Odaberi broj kopije za preuzimanje (ne mijenja postojeći napredak):\n'+copies.map((c,i)=>(i+1)+'. '+(c.key.includes(':journal:')?'Nesačuvana kartica':'Prethodna kopija')+' · '+Object.keys(c.value.mastery||{}).length+' provjerenih').join('\n'),'1');if(choice===null)return;const item=copies[Number(choice)-1];if(item)downloadProgress(item.value,'vjeronauka-rezervna-kopija.json')};
window.addEventListener('storage',e=>{if(e.key===STORAGE_KEY){$('progressNotice').textContent='Druga kartica je promijenila napredak. Prije nastavka osvježi stranicu ili izvezi svoj napredak.';$('storageStatus').textContent=$('progressNotice').textContent}});

if(requestedLesson&&lessons.some(l=>l.id===requestedLesson)&&last?.lessonId!==requestedLesson)last={lessonId:requestedLesson,screen:'quiz'};
const lesson=()=>lessons[lessonIndex],state=()=>states[lessonIndex],quizQuestions=()=>VQ.questionsFor(lesson(),state());
function saveProgress(){if(activeScreen!=='login')last={lessonId:lesson().id,screen:activeScreen};if(initializing)return Promise.resolve(true);return persistence.persist(payload())}
function refreshControls(){const n=VQ.wrongIds(lesson(),mastery).length;$('retryWrong').textContent='Ponovi greške ('+n+')';$('retryWrong').disabled=!n;}
function renderDashboard(){const t=VQ.summarize(lessons,states,mastery);$('dashboardStats').replaceChildren();for(const [label,value] of [['Provjereno',t.checked+' / '+t.total],['Tačno',t.correct],['Tačnost',t.checked?Math.round(100*t.correct/t.checked)+'%':'—'],['Greške za ponavljanje',t.wrong],['Još neprovjereno',(t.total-t.checked)],['Složeno barem jednom',lessons.flatMap(l=>l.exercises).filter(e=>extra.solved[e.id]).length+' / '+t.exercises],['Dopunjeno barem jednom',lessons.flatMap(l=>l.exercises).filter(e=>extra.solved[e.clozeId]).length+' / '+t.exercises],['Završeni pokušaji',extra.history.length]]){const card=document.createElement('div'),v=document.createElement('strong'),p=document.createElement('span');card.className='dashboard-stat';v.textContent=value;p.textContent=label;card.append(v,p);$('dashboardStats').append(card)}const prev=lessons.find(l=>l.id===last?.lessonId);$('resumeInfo').textContent=prev?'Posljednja lekcija: '+prev.title:'Odaberi lekciju ili započni prvi kviz.';$('dashboardWrong').disabled=!t.wrong;$('recoverProgress').hidden=!persistence.recoveries().length;renderHistory();$('dashboardLessons').replaceChildren();lessons.forEach((l,i)=>{const count=l.questions.filter(q=>typeof mastery[q.id]==='boolean').length,correct=l.questions.filter(q=>mastery[q.id]===true).length,b=document.createElement('button');b.textContent=(i+1)+'. '+l.title;const detail=document.createElement('small'),bar=document.createElement('progress'),best=VQP.best(extra.history,l.id,l.questions.length);detail.textContent='Tačno: '+correct+' · Netačno: '+(count-correct)+' · Neprovjereno: '+(l.questions.length-count)+' · najbolji puni kviz: '+(best<0?'—':Math.round(best*100)+'%');bar.max=l.questions.length;bar.value=correct;bar.setAttribute('aria-label','Savladana pitanja');b.append(detail,bar);b.onclick=()=>{lessonIndex=i;renderNotes();show('essentials');window.scrollTo(0,0)};$('dashboardLessons').append(b)});}
function renderHistory(){const box=$('dashboardHistory');box.replaceChildren();const h=document.createElement('h2');h.textContent='Historija završenih pokušaja';box.append(h);if(!extra.history.length){const p=document.createElement('p');p.textContent='Još nema završenih pokušaja.';box.append(p);return}const list=document.createElement('ol');list.className='history-list';for(const item of extra.history.slice(-20).reverse()){const li=document.createElement('li');li.textContent=lessons.find(l=>l.id===item.lessonId).title+' · '+item.correct+'/'+item.total+' · '+(item.kind==='wrong'?'Greške':item.kind==='random'?'Nasumični':'Redovni')+' · '+new Date(item.date).toLocaleString('bs');list.append(li)}box.append(list);const p=document.createElement('p');p.className='small muted';p.textContent='Prikaz posljednjih 20; svi završeni pokušaji čuvaju se u izvozu.';box.append(p)}
function resumeLearning(){lessonIndex=Math.max(0,lessons.findIndex(l=>l.id===last?.lessonId));if(!last)lessonIndex=entryLessonIndex;switch(last?.screen){case 'practice':show('practice');drawExercise(true);break;case 'cloze':show('cloze');drawCloze(true);break;case 'essentials':renderNotes();show('essentials');break;case 'results':renderResults();show('results');break;default:openQuiz();}}
function startAttempt(kind,global=false){const ids=kind==='wrong'?VQ.wrongIds(lesson(),mastery):null;if(ids&&!ids.length)return false;const s=state();if(s.answers.some(a=>a!==null)&&!s.submitted&&!window.confirm('Započeti novi pokušaj? Trenutni nedovršeni pokušaj bit će zamijenjen; provjereni rezultati ostaju.'))return false;if(!global)extra.review=null;extra.attempts[lesson().id]=VQP.uid();Object.assign(s,VQ.createAttempt(lesson(),kind,ids));$('finishError').textContent='';openQuiz();window.scrollTo(0,0);return true;}
$('resume').onclick=resumeLearning;$('randomQuiz').onclick=()=>startAttempt('random');$('retryWrong').onclick=()=>startAttempt('wrong');
function nextReview(start){const review=extra.review;if(!review)return false;const oldIndex=lessonIndex,oldReview={queue:review.queue.slice(),index:review.index};for(let i=start;i<review.queue.length;i++){const n=lessons.findIndex(l=>l.id===review.queue[i]);if(n<0||!VQ.wrongIds(lessons[n],mastery).length)continue;review.index=i;lessonIndex=n;if(startAttempt('wrong',true))return true;lessonIndex=oldIndex;extra.review=oldReview;return false}extra.review=null;saveProgress();show('login');return true}
$('dashboardWrong').onclick=()=>{const prior=extra.review;extra.review={queue:lessons.filter(l=>VQ.wrongIds(l,mastery).length).map(l=>l.id),index:0};if(!nextReview(0))extra.review=prior};
$('nextWrongLesson').onclick=()=>{if(extra.review)nextReview(extra.review.index+1)};
$('clearProgress').onclick=async()=>{if(!window.confirm('Trajno obrisati sav napredak i rezervne kopije ovog kviza na pregledniku?'))return;await persistence.persist(payload());persistence.resetExpected();states=lessons.map(newLessonState);mastery=Object.create(null);last=null;extra=VQP.metadata(lessons,null,states);lessonIndex=entryLessonIndex;applyBoard();show('login');if(await saveProgress()){persistence.clearBackups();$('recoverProgress').hidden=true}};
function show(id){
 activeScreen=id;for(const key of ['login','quiz','results','practice','essentials','cloze'])$(key).hidden=key!==id;
 for(const key of ['logout','modes','lessonPanel'])$(key).hidden=id==='login';
 $('quizMode').setAttribute('aria-pressed',String(id==='quiz'||id==='results'));
 $('clozeMode').setAttribute('aria-pressed',String(id==='cloze'));
 $('practiceMode').setAttribute('aria-pressed',String(id==='practice'));
 $('notesMode').setAttribute('aria-pressed',String(id==='essentials'));
 $('lessonSelect').value=String(lessonIndex);$('lessonFocus').textContent=lesson().focus;
 $('quizMode').textContent=`Kviz · ${lesson().questions.length} pitanja`;
 refreshControls();if(id==='login')renderDashboard();saveProgress();
}
function render(focus=false){
 const s=state(),questions=quizQuestions(),q=questions[s.position],count=s.answers.filter(a=>a!==null).length;
 $('attemptLabel').textContent=(s.kind==='wrong'?'Ponavljanje prethodnih grešaka':s.kind==='random'?'Nasumični kviz':'Redovni kviz')+(extra.review&&extra.review.queue[extra.review.index]===lesson().id?' · lekcija '+(extra.review.index+1)+' / '+extra.review.queue.length:'');
 $('counter').textContent=`Pitanje ${s.position+1} / ${questions.length}`;
 $('answered').textContent=`Odgovoreno: ${count} / ${questions.length}`;
 $('progress').style.width=`${count/questions.length*100}%`;
 $('source').textContent=`Udžbenik · str. ${q.page}${q.section?' · '+q.section:''}`;
 $('question').textContent=q.q;$('options').replaceChildren();
 s.optionOrders[s.position].forEach((index,displayIndex)=>{const text=q.opts[index];const label=document.createElement('label');label.className='option';const radio=document.createElement('input');radio.type='radio';radio.name='answer';radio.value=index;radio.checked=s.answers[s.position]===index;radio.disabled=s.checked[s.position];radio.addEventListener('change',()=>{s.answers[s.position]=index;$('finishError').textContent='';render();$('options').querySelectorAll('input')[displayIndex].focus();});const span=document.createElement('span');span.textContent=text;label.append(radio,span);$('options').append(label);});
 $('checkAnswer').disabled=s.answers[s.position]===null||s.checked[s.position];
 $('answerFeedback').hidden=!s.checked[s.position];$('answerFeedback').replaceChildren();
 if(s.checked[s.position]){
  const correct=s.answers[s.position]===q.correct;
  $('answerFeedback').className='review'+(correct?'':' wrong');
  for(const text of [correct?'Tačno!':'Netačno.',`Tačan odgovor: ${q.opts[q.correct]}`,q.ex]){
   const p=document.createElement('p');p.textContent=text;$('answerFeedback').append(p);
  }
 }
 $('previous').disabled=s.position===0;$('next').disabled=s.position===questions.length-1;$('numbers').replaceChildren();
 questions.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.textContent=(i+1)+(s.checked[i]?' ✓':'');b.className=(s.answers[i]!==null?'answered ':'')+(i===s.position?'current':'');b.setAttribute('aria-label',`Pitanje ${i+1}${s.checked[i]?', provjereno':s.answers[i]!==null?', odgovoreno':', neodgovoreno'}`);if(i===s.position)b.setAttribute('aria-current','step');b.onclick=()=>{s.position=i;render(true);};$('numbers').append(b);});
 refreshControls();saveProgress();if(focus)$('question').focus();
}
function renderResults(){
 const s=state(),questions=quizQuestions(),total=VQ.score(lesson(),s).correct;
 const checkedCount=s.checked.filter(Boolean).length,remaining=questions.length-checkedCount;$('nextWrongLesson').hidden=!(extra.review&&extra.review.queue[extra.review.index]===lesson().id&&s.submitted);$('nextWrongLesson').textContent=extra.review&&extra.review.index===extra.review.queue.length-1?'Završi ponavljanje svih lekcija':'Sljedeća lekcija s greškama →';
 $('score').textContent=`${total} / ${questions.length}`;
 $('summary').textContent=`${lesson().title} · Provjereno ${checkedCount} od ${questions.length}. Tačno ${total}, netačno ${checkedCount-total}, neodgovoreno ${remaining}. `+(remaining?`Preostalo za odgovor: ${remaining}.`:total===questions.length?'Odlično! Svi odgovori su tačni.':'Pregledaj objašnjenja i ponovi gradivo.');
 $('review').replaceChildren();questions.forEach((q,i)=>{if(!s.checked[i])return;const correct=s.answers[i]===q.correct,article=document.createElement('article');article.className='review'+(correct?'':' wrong');const status=document.createElement('div');status.className='status';status.textContent=correct?'Tačno · 1 bod':'Netačno · 0 bodova';const heading=document.createElement('h3');heading.textContent=`${i+1}. ${q.q}`;article.append(status,heading);for(const text of [`Tvoj odgovor: ${q.opts[s.answers[i]]}`,`Tačan odgovor: ${q.opts[q.correct]}`,`${q.ex} (str. ${q.page}${q.section?', '+q.section:''})`]){const p=document.createElement('p');p.textContent=text;article.append(p);}$('review').append(article);});
}
function openQuiz(){if(state().submitted){renderResults();show('results');}else{show('quiz');render(true);}}
function renderNotes(){
 $('notesPages').textContent=`Najvažnije · Stranice ${lesson().pages}`;$('notesTitle').textContent=lesson().title;$('notesContent').replaceChildren();
 for(const [heading,text] of lesson().notes){const div=document.createElement('div');div.className='note-block';const h=document.createElement('h2');h.textContent=heading;const p=document.createElement('p');p.textContent=text;div.append(h,p);$('notesContent').append(div);}
 for(const spec of lesson().tables||[]){
  const table=document.createElement('table');table.className='lesson-table';
  const caption=document.createElement('caption');caption.textContent=spec.title;table.append(caption);
  const head=table.createTHead(),hr=head.insertRow();for(const label of spec.headers){const th=document.createElement('th');th.scope='col';th.textContent=label;hr.append(th);}
  const body=table.createTBody();for(const row of spec.rows){const tr=body.insertRow();row.forEach((text,i)=>{const cell=document.createElement(i===0?'th':'td');if(i===0)cell.scope='row';cell.textContent=text;tr.append(cell);});}
  $('notesContent').append(table);if(spec.note){const note=document.createElement('p');note.className='table-note';note.textContent=spec.note;$('notesContent').append(note);}
 }
 if(lesson().references?.length){const details=document.createElement('details'),summary=document.createElement('summary'),list=document.createElement('ul');details.className='lesson-references';summary.textContent='Dodatni izvori za provjeru otvorenih tabela';for(const [label,url] of lesson().references){const li=document.createElement('li'),a=document.createElement('a');a.href=url;a.textContent=label;a.target='_blank';a.rel='noopener noreferrer';li.append(a);list.append(li);}details.append(summary,list);$('notesContent').append(details);}
 $('competencies').replaceChildren();if(lesson().competencies.length){const h=document.createElement('h2');h.textContent='Kao muslimani trebamo · svih 12 stavki';const list=document.createElement('ol');list.className='competency-list';for(const text of lesson().competencies){const li=document.createElement('li');li.textContent=text;list.append(li);}$('competencies').append(h,list);}
}
function wordEditDone(s){s.feedback='';s.solved=false;s.checked=false;s.bad=false;s.selected=null;}
function moveSelectedWord(destination,focusWord=false){
 const s=state().exerciseStates[state().exercisePosition],from=s.selected;
 if(from===null||!Number.isInteger(destination)||destination<0||destination>=s.chosen.length||destination===from)return;
 const [id]=s.chosen.splice(from,1);s.chosen.splice(destination,0,id);
 wordEditDone(s);s.selected=destination;drawExercise();
 if(focusWord)$('pieceAnswer').querySelectorAll('button')[destination].focus({preventScroll:true});
}
function drawExercise(focus=false){
 const ls=state(),exercises=lesson().exercises,ex=exercises[ls.exercisePosition],s=ls.exerciseStates[ls.exercisePosition];
 $('practiceProgress').textContent=`Samostalno složeno: ${ls.exerciseStates.filter(s=>s.solved).length} / ${exercises.length}`;
 $('exerciseSelect').replaceChildren();exercises.forEach((e,i)=>{const b=document.createElement('button');b.className='ghost';b.textContent=`${i+1}. ${e.kind}${ls.exerciseStates[i].solved?' ✓':''}`;b.setAttribute('aria-current',String(i===ls.exercisePosition));b.onclick=()=>{ls.exercisePosition=i;drawExercise(true);};$('exerciseSelect').append(b);});
 $('exerciseKind').textContent=ex.kind;$('exerciseTitle').textContent=ex.title;$('exerciseSource').textContent=ex.source;$('pieceCount').textContent=`(${s.chosen.length}/${ex.parts.length})`;$('exerciseNote').textContent=lesson().note;
 for(const [zone,values] of [['pieceBank',s.bank],['pieceAnswer',s.chosen]]){
  $(zone).replaceChildren();if(!values.length){const hint=document.createElement('p');hint.className='empty-hint';hint.textContent=zone==='pieceBank'?'Sve riječi su dodane. Klikni riječ u odgovoru pa je pomjeri lijevo, desno ili na odabrano mjesto.':'Ovdje će se pojaviti riječi koje odabereš.';$(zone).append(hint);}
  values.forEach((id,position)=>{
   const b=document.createElement('button'),inAnswer=zone==='pieceAnswer',wrong=inAnswer&&s.checked&&ex.parts[id]!==ex.parts[position],selected=inAnswer&&s.selected===position;
   b.className='piece'+(inAnswer?' chosen':'')+(wrong?' wrong-position':'')+(selected?' swap-selected':'');b.dataset.piece=id;
   b.setAttribute('aria-label',(inAnswer?`Riječ ${position+1}, odaberi za pomjeranje ili zamjenu: `:(s.selected!==null?'Zamijeni odabranu riječ ovom: ':'Dodaj riječ: '))+ex.parts[id]+(wrong?' — pogrešno mjesto':''));
   if(inAnswer)b.setAttribute('aria-pressed',String(selected));if(wrong)b.title='Riječ je na pogrešnom mjestu';
   if(inAnswer){const n=document.createElement('span');n.className='piece-number';n.textContent=position+1;b.append(n);}b.append(document.createTextNode(ex.parts[id]));
   if(inAnswer)b.onkeydown=event=>{
    if(event.altKey&&(event.key==='ArrowLeft'||event.key==='ArrowRight')){
     event.preventDefault();s.selected=position;moveSelectedWord(position+(event.key==='ArrowLeft'?-1:1),true);
    }
   };
   b.onclick=()=>{
    let focusZone=zone,focusPosition=position;
    if(inAnswer){
     if(s.selected===null)s.selected=position;
     else if(s.selected===position)s.selected=null;
     else{const first=s.selected;[s.chosen[first],s.chosen[position]]=[s.chosen[position],s.chosen[first]];wordEditDone(s);}
    }else if(s.selected!==null){
     const first=s.selected,previous=s.chosen[first];s.chosen[first]=id;s.bank[position]=previous;wordEditDone(s);focusZone='pieceAnswer';focusPosition=first;
    }else{s.bank.splice(position,1);s.chosen.push(id);wordEditDone(s);}
    drawExercise();const buttons=$(focusZone).querySelectorAll('button');if(buttons.length)buttons[Math.min(focusPosition,buttons.length-1)].focus({preventScroll:true});else $('checkOrder').focus({preventScroll:true});
   };$(zone).append(b);
  });
 }
 $('swapHint').textContent=s.selected===null?'Klikni riječ u svom odgovoru, zatim koristi dugmad za pomjeranje. Nije potrebno uklanjati riječi.':`Odabrana riječ ${s.selected+1}: „${ex.parts[s.chosen[s.selected]]}”. Pomjeri je lijevo/desno ili izaberi novo mjesto i klikni „Premjesti”. Klik na drugu složenu riječ zamjenjuje njihova mjesta.`;
 $('moveWordLeft').disabled=s.selected===null||s.selected===0;
 $('moveWordRight').disabled=s.selected===null||s.selected===s.chosen.length-1;
 $('wordDestination').replaceChildren();
 s.chosen.forEach((_,i)=>{const option=document.createElement('option');option.value=String(i);option.textContent=String(i+1);$('wordDestination').append(option);});
 $('wordDestination').disabled=s.selected===null;
 $('wordDestination').value=s.selected===null?'':String(s.selected);
 $('moveWordTo').disabled=s.selected===null||s.chosen.length<2;
 $('cancelWordSelection').disabled=s.selected===null;$('returnSelectedWord').disabled=s.selected===null;
 $('orderFeedback').hidden=!s.feedback;$('orderFeedback').textContent=s.feedback;$('orderFeedback').className='feedback'+(s.bad?' bad':'');
 $('orderSolution').hidden=!s.revealed;$('orderSolution').textContent='Tačan redoslijed: '+ex.parts.join(' ');
 saveProgress();if(focus)$('exerciseTitle').focus();
}
$('moveWordLeft').onclick=()=>{const s=state().exerciseStates[state().exercisePosition];if(s.selected!==null)moveSelectedWord(s.selected-1);};
$('moveWordRight').onclick=()=>{const s=state().exerciseStates[state().exercisePosition];if(s.selected!==null)moveSelectedWord(s.selected+1);};
$('moveWordTo').onclick=()=>{if($('wordDestination').value!=='')moveSelectedWord(Number($('wordDestination').value));};
$('cancelWordSelection').onclick=()=>{const s=state().exerciseStates[state().exercisePosition];s.selected=null;drawExercise();};
$('returnSelectedWord').onclick=()=>{const s=state().exerciseStates[state().exercisePosition];if(s.selected===null)return;const position=s.selected;s.bank.push(s.chosen.splice(position,1)[0]);wordEditDone(s);drawExercise();const buttons=$('pieceAnswer').querySelectorAll('button');if(buttons.length)buttons[Math.min(position,buttons.length-1)].focus({preventScroll:true});};
$('previous').onclick=()=>{if(state().position>0){state().position--;render(true);}};
$('next').onclick=()=>{if(state().position<quizQuestions().length-1){state().position++;render(true);}};
$('checkAnswer').onclick=()=>{const s=state();if(s.answers[s.position]===null||s.checked[s.position])return;s.checked[s.position]=true;VQ.record(lesson(),s,mastery,s.position);render();};
$('finish').onclick=()=>{const s=state();s.checked=s.answers.map(answer=>answer!==null);s.checked.forEach((v,i)=>{if(v)VQ.record(lesson(),s,mastery,i)});s.submitted=s.checked.every(Boolean);VQP.addHistory(extra,lesson(),s,VQ.score(lesson(),s));renderResults();show('results');window.scrollTo(0,0);};
$('continueQuiz').onclick=()=>{const s=state();s.submitted=false;const pending=s.checked.indexOf(false);if(pending>=0)s.position=pending;openQuiz();};
$('restart').onclick=()=>startAttempt('standard');
$('logout').onclick=()=>{show('login');window.scrollTo(0,0);$('resume').focus();};
$('checkOrder').onclick=()=>{const ls=state(),s=ls.exerciseStates[ls.exercisePosition],ex=lesson().exercises[ls.exercisePosition];s.selected=null;s.bad=true;s.checked=s.chosen.length===ex.parts.length;const mistakes=s.chosen.filter((value,i)=>ex.parts[value]!==ex.parts[i]).length;if(!s.checked)s.feedback='Najprije dodaj sve riječi teksta.';else if(mistakes===0){s.bad=false;s.solved=!s.revealed;if(s.solved)extra.solved[ex.id]=true;s.feedback=s.revealed?'Tačno složeno uz prikazano rješenje. Klikni „Izmiješaj ponovo” za samostalan pokušaj.':'Tačno! Sve riječi su na pravom mjestu.';}else{s.solved=false;s.feedback=`Crveno su označene riječi na pogrešnom mjestu (${mistakes}). Klikni pogrešnu riječ pa je pomjeri lijevo/desno ili na odabrano mjesto, zatim ponovo provjeri.`;}drawExercise();};
$('shuffleOrder').onclick=()=>{const ls=state();ls.exerciseStates[ls.exercisePosition]=newExerciseState(lesson().exercises[ls.exercisePosition]);drawExercise(true);};
$('revealOrder').onclick=()=>{const s=state().exerciseStates[state().exercisePosition];s.revealed=true;s.solved=false;s.checked=false;s.selected=null;s.feedback='Rješenje je prikazano ispod. Za samostalan pokušaj ponovo izmiješaj riječi.';s.bad=false;drawExercise();};
$('practiceMode').onclick=()=>{show('practice');drawExercise(true);};
$('quizMode').onclick=openQuiz;
$('startLessonQuiz').onclick=openQuiz;
$('notesMode').onclick=()=>{renderNotes();show('essentials');};
$('lessonSelect').onchange=()=>{extra.review=null;lessonIndex=Number($('lessonSelect').value);$('finishError').textContent='';renderNotes();show('essentials');window.scrollTo(0,0);};

function normalizeCloze(value){return value.toLocaleLowerCase('bs').normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();}
function clozeWord(value){return value.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,'');}
function newClozeState(ex,indices,extras){const choices=indices.map(i=>clozeWord(ex.parts[i])).concat(extras.map(clozeWord));return {answers:Array(indices.length).fill(''),chosen:Array(indices.length).fill(null),choices,order:mixedIndices(choices.length),selected:0,results:Array(indices.length).fill(null),solved:false,revealed:false,feedback:'',bad:false};}
function currentCloze(){const ls=state(),ei=ls.clozePosition;if(!ls.clozeStates[ei])ls.clozeStates[ei]=newClozeState(lesson().exercises[ei],clozeSpecs[lessonIndex][ei],clozeExtras[lessonIndex][ei]);return ls.clozeStates[ei];}
function editCloze(slot,id){const s=currentCloze();if(id!==null&&s.chosen.includes(id))return;s.chosen[slot]=id;s.answers[slot]=id===null?'':s.choices[id];s.results[slot]=null;s.solved=false;s.bad=false;s.feedback='Odgovor je izmijenjen. Klikni „Provjeri dopune” kada završiš.';if(id!==null){const next=s.chosen.findIndex((v,i)=>i>slot&&v===null);s.selected=next>=0?next:s.chosen.findIndex(v=>v===null);if(s.selected<0)s.selected=slot;}drawCloze();$('clozeInput'+s.selected).focus({preventScroll:true});}
function updateClozeStatus(){
 const ls=state(),s=currentCloze();
 $('clozeProgress').textContent=`Samostalno dopunjeno: ${ls.clozeStates.filter(x=>x&&x.solved).length} / ${lesson().exercises.length}`;
 for(let i=0;i<lesson().exercises.length;i++)$('clozeSelect').options[i].textContent=`${i+1}. ${lesson().exercises[i].title}${ls.clozeStates[i]?.solved?' ✓':''}`;
 $('clozeFeedback').hidden=!s.feedback;$('clozeFeedback').textContent=s.feedback;$('clozeFeedback').className='feedback'+(s.bad?' bad':'');
 $('clozeText').querySelectorAll('.cloze-gap').forEach((wrap,i)=>{
  const result=s.results[i],button=wrap.querySelector('button');wrap.className='cloze-gap'+(result===true?' correct':result===false?' wrong':'')+(s.selected===i?' selected':'');
  button.textContent=s.answers[i]||'Odaberi riječ';button.setAttribute('aria-pressed',String(s.selected===i));button.setAttribute('aria-label',`Dopuna ${i+1}: ${s.answers[i]||'prazno'}. Odaberi ovo mjesto.`);
  wrap.querySelector('.cloze-status').textContent=result===true?'✓ Tačno':result===false?(s.answers[i]?'✗ Netačno':'✗ Nedostaje'):'';
 });
 $('clozeBankHint').textContent=`Odabrana dopuna ${s.selected+1}${s.answers[s.selected]?': „'+s.answers[s.selected]+'”':''}. Klikni ponuđenu riječ da je postaviš na to mjesto.`;
 $('returnClozeWord').disabled=s.chosen[s.selected]===null;
 $('clozeBank').replaceChildren();s.order.filter(id=>!s.chosen.includes(id)).forEach(id=>{const b=document.createElement('button');b.type='button';b.className='piece';b.dataset.choice=id;b.textContent=s.choices[id];b.setAttribute('aria-label',`Stavi „${s.choices[id]}” u dopunu ${s.selected+1}`);b.onclick=()=>editCloze(s.selected,id);$('clozeBank').append(b);});
 if(!$('clozeBank').children.length)$('clozeBank').textContent='Sve ponuđene riječi su postavljene. Za izmjenu odaberi dopunu i vrati riječ među ponuđene.';
 $('clozeSolution').hidden=!s.revealed;
 if(s.revealed){const ex=lesson().exercises[ls.clozePosition];$('clozeSolution').replaceChildren();const p=document.createElement('p');p.textContent='Tačne dopune: '+clozeSpecs[lessonIndex][ls.clozePosition].map((index,i)=>`${i+1}. ${ex.parts[index]}`).join(' · ');const full=document.createElement('p');full.textContent=ex.parts.join(' ');$('clozeSolution').append(p,full);}else $('clozeSolution').replaceChildren();
 saveProgress();
}
function drawCloze(focus=false){
 const ls=state(),ex=lesson().exercises[ls.clozePosition],s=currentCloze(),indices=clozeSpecs[lessonIndex][ls.clozePosition];
 $('clozeSelect').replaceChildren();lesson().exercises.forEach((ex,i)=>{const opt=document.createElement('option');opt.value=String(i);$('clozeSelect').append(opt);});$('clozeSelect').value=String(ls.clozePosition);
 $('clozeTitle').textContent=`Tekst ${ls.clozePosition+1} · ${ex.title}`;$('clozeSource').textContent=`${ex.kind} · ${ex.source}`;
 $('clozeCount').textContent=`Dopuni ${indices.length} riječi · Ponuđeno ${s.choices.length}${s.choices.length>indices.length?' · Neke riječi su višak':''}`;$('clozeText').replaceChildren();
 ex.parts.forEach((word,index)=>{
  if(index)$('clozeText').append(document.createTextNode(' '));const slot=indices.indexOf(index);
  if(slot<0){$('clozeText').append(document.createTextNode(word));return;}
  const wrap=document.createElement('span');wrap.className='cloze-gap';const label=document.createElement('span');label.className='cloze-label';label.textContent=`Dopuna ${slot+1}`;
  const button=document.createElement('button');button.id=`clozeInput${slot}`;button.type='button';button.className='cloze-slot';button.setAttribute('aria-describedby',`clozeStatus${slot}`);button.onclick=()=>{s.selected=slot;updateClozeStatus();};
  const status=document.createElement('span');status.id=`clozeStatus${slot}`;status.className='cloze-status';wrap.append(label,button,status);$('clozeText').append(wrap);
 });
 updateClozeStatus();if(focus)$('clozeTitle').focus();
}
$('clozeMode').onclick=()=>{show('cloze');drawCloze(true);};
$('clozeSelect').onchange=()=>{state().clozePosition=Number($('clozeSelect').value);drawCloze(true);};
$('returnClozeWord').onclick=()=>editCloze(currentCloze().selected,null);
$('clozeForm').onsubmit=event=>{
 event.preventDefault();const s=currentCloze(),ex=lesson().exercises[state().clozePosition],indices=clozeSpecs[lessonIndex][state().clozePosition];
 s.results=indices.map((index,i)=>normalizeCloze(s.answers[i])===normalizeCloze(ex.parts[index]));const total=s.results.filter(Boolean).length;
 s.solved=total===indices.length&&!s.revealed;if(s.solved)extra.solved[ex.clozeId]=true;s.bad=total!==indices.length;
 s.feedback=`Tačno: ${total} / ${indices.length}. `+(total===indices.length?(s.revealed?'Dopunjeno uz prikazano rješenje. Za samostalan pokušaj klikni „Pokušaj ponovo”.':'Odlično! Sve riječi su tačno dopunjene.'):'Odaberi crvenu dopunu pa riječ iz ponude. Ostale odgovore ne trebaš brisati.');updateClozeStatus();
};
$('resetCloze').onclick=()=>{const ei=state().clozePosition;state().clozeStates[ei]=newClozeState(lesson().exercises[ei],clozeSpecs[lessonIndex][ei],clozeExtras[lessonIndex][ei]);drawCloze();$('clozeInput0').focus();};
$('revealCloze').onclick=()=>{const s=currentCloze();s.revealed=true;s.solved=false;s.bad=false;s.feedback='Rješenje je prikazano ispod. Ovaj pokušaj neće biti označen kao samostalno riješen.';updateClozeStatus();};

applyBoard();show('login');initializing=false;$('storageStatus').textContent='Napredak se čuva na ovom pregledniku.';
if((location.protocol==='https:'||location.hostname==='localhost'||location.hostname==='127.0.0.1')&&'serviceWorker' in navigator){navigator.serviceWorker.register('./sw.js').then(reg=>{function offer(){if(reg.waiting){$('reloadUpdate').hidden=false;$('reloadUpdate').onclick=async()=>{await saveProgress();reg.waiting.postMessage('ACTIVATE')}}}offer();reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')offer()})});reg.update().catch(()=>{});let controlled=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener('controllerchange',()=>{if(controlled)location.reload();controlled=true})}).catch(()=>{$('storageStatus').textContent+=' Offline keš nije dostupan.'})}

VQS.mount({save:saveProgress});

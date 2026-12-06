/* Čuvanje napretka 2.1: isti format i ključ kao u verzijama 2.0 i 2.0.1. */
(function(root){'use strict';
function uid(){return globalThis.crypto?.randomUUID?.()||Date.now().toString(36)+'-'+Math.random().toString(36).slice(2)}
function metadata(ls,saved,states){const known=new Set(ls.flatMap(l=>l.exercises.flatMap(e=>[e.id,e.clozeId]))),solved={};for(const id of known)if(saved?.extra?.solved?.[id]===true)solved[id]=true;ls.forEach((l,i)=>l.exercises.forEach((e,j)=>{if(states[i].exerciseStates[j]?.solved)solved[e.id]=true;if(states[i].clozeStates[j]?.solved)solved[e.clozeId]=true}));const byId=new Map(ls.map(l=>[l.id,l])),history=[];const seen=new Set();for(const h of Array.isArray(saved?.extra?.history)?saved.extra.history:[]){const l=byId.get(h?.lessonId);if(!l||typeof h.id!=='string'||seen.has(h.id)||!['standard','random','wrong'].includes(h.kind)||!Number.isInteger(h.total)||h.total<1||h.total>l.questions.length||!Number.isInteger(h.correct)||h.correct<0||h.correct>h.total||!Number.isInteger(h.checked)||h.checked<h.correct||h.checked>h.total||typeof h.date!=='string'||!Number.isFinite(Date.parse(h.date)))continue;seen.add(h.id);history.push({id:h.id,lessonId:h.lessonId,kind:h.kind,total:h.total,checked:h.checked,correct:h.correct,date:h.date})}const attempts={};for(const l of ls){const id=saved?.extra?.attempts?.[l.id];attempts[l.id]=typeof id==='string'&&id.length<=100?id:uid()}const q=saved?.extra?.review,review=q&&Array.isArray(q.queue)&&q.queue.every(id=>byId.has(id))&&new Set(q.queue).size===q.queue.length&&Number.isInteger(q.index)&&q.index>=0&&q.index<q.queue.length?{queue:q.queue.slice(),index:q.index}:null;return {solved,history,attempts,review,board:saved?.extra?.board===true}}
function addHistory(extra,l,s,score){if(!s.submitted||score.checked!==score.total)return false;const id=extra.attempts[l.id];if(extra.history.some(h=>h.id===id))return false;extra.history.push({id,lessonId:l.id,kind:s.kind,total:score.total,checked:score.checked,correct:score.correct,date:new Date().toISOString()});return true}
function best(history,lessonId,total){return history.filter(h=>h.lessonId===lessonId&&h.kind!=='wrong'&&h.checked===h.total&&(total===undefined||h.total===total)).reduce((max,h)=>Math.max(max,h.correct/h.total),-1)}
function token(v){return v?.revision||null}
function safeGet(s,k){try{return s?.getItem(k)??null}catch{return null}}
function decode(v){try{return v?JSON.parse(v):null}catch{return null}}
function save(s,k,v){try{if(!s)return false;s.setItem(k,JSON.stringify(v));return true}catch{return false}}
function makeStore(storage,key,initial,notify,locks){let expected=token(initial),conflict=false,pending=Promise.resolve(),lastPayload=null;const journal=key+':journal:'+uid(),backup=key+':backup';const tell=(message,bad)=>notify(message,bad);
function persist(payload,{replace=false}={}){
  const json=JSON.stringify(payload);
  if(!replace&&json===lastPayload)return pending;
  lastPayload=json;
  const entry={...JSON.parse(json),revision:uid()};
  if(!save(storage,journal,entry)){
    lastPayload=null;
    tell('Pohrana nije dostupna ili je puna. Izvezi napredak prije zatvaranja.',true);
    // Ne vraćati rezultat ranijeg upisa i ne preskakati već zakazane upise.
    pending=pending.catch(()=>false).then(()=>{
      tell('Pohrana nije dostupna ili je puna. Izvezi napredak prije zatvaranja.',true);
      return false;
    });
    return pending;
  }
  const work=()=>{
    const current=decode(safeGet(storage,key));
    if(conflict||token(current)!==expected){
      conflict=true;
      tell('Napredak je izmijenjen u drugoj kartici. Ova kopija je sačuvana odvojeno. Izvezi je ili učitaj rezervnu kopiju prije ponovnog otvaranja.',true);
      return false;
    }
    if(current&&!save(storage,backup,current)){
      tell('Nije moguće sačuvati rezervnu kopiju. Napredak je u odvojenoj kopiji.',true);
      return false;
    }
    if(!save(storage,key,entry)){tell('Glavna pohrana nije uspjela. Izvezi napredak.',true);return false}
    expected=entry.revision;
    if(decode(safeGet(storage,journal))?.revision===entry.revision)try{storage.removeItem(journal)}catch{}
    tell('Napredak je lokalno sačuvan.',false);
    return true;
  };
  pending=pending.catch(()=>false).then(()=>locks?.request?locks.request(key,work):work())
    .catch(()=>{tell('Čuvanje nije uspjelo. Izvezi napredak.',true);return false})
    .then(ok=>{if(!ok&&lastPayload===json)lastPayload=null;return ok});
  return pending;
}
function recoveries(){const items=[];try{for(let i=0;i<storage.length;i++){const k=storage.key(i);if(k===backup||k?.startsWith(key+':journal:')){const v=decode(safeGet(storage,k));if(v?.version===2)items.push({key:k,value:v})}}}catch{}return items}
function resetExpected(){expected=token(decode(safeGet(storage,key)));conflict=false;lastPayload=null}
function clearBackups(){try{for(const x of recoveries())storage.removeItem(x.key)}catch{}}
return {persist,recoveries,resetExpected,clearBackups}}
const api={uid,metadata,addHistory,best,makeStore};if(typeof module==='object'&&module.exports)module.exports=api;else root.VQP=api;
})(globalThis);

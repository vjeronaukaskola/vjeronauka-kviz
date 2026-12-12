export const cloudScript=String.raw`
const VQC=(()=>{
 const key=VQS.storageKey,metaKey=key+':cloud';
 let revision=0,resetEpoch=0,notify=()=>{},timer,busy=null,blocked=false,ready=false;
 const read=k=>{const raw=localStorage.getItem(k);return raw?JSON.parse(raw):null};
 const clean=v=>{if(!v)return null;const copy={...v};delete copy.revision;return copy};
 const serial=v=>JSON.stringify(clean(v));
 const backup=(v,name)=>{if(v)localStorage.setItem(key+':journal:cloud-'+name,JSON.stringify(v))};
 const work=v=>v&&(Object.keys(v.mastery||{}).length||v.last||v.extra?.history?.length||Object.keys(v.extra?.solved||{}).length||Object.values(v.lessons||{}).some(l=>l.answers?.some(a=>a!==null)||l.exerciseStates?.some(e=>e.chosen?.length)||l.clozeStates?.some(e=>e?.chosen?.some(a=>a!==null))));
 async function request(method,body){const r=await fetch('/api/progress',{method,cache:'no-store',credentials:'same-origin',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json','X-VQ-Request':'1'},...(body?{body:JSON.stringify(body)}:{})});if(!r.ok){const e=Error('HTTP '+r.status);e.status=r.status;throw e}return r.json()}
 const lock=fn=>navigator.locks?.request?navigator.locks.request(key,fn):fn();
 const pending=(local,meta)=>meta&&'localRevision' in meta?(local?.revision??null)!==meta.localRevision:serial(local)!==(meta?.synced??'null');
 function dirty(){try{return pending(read(key),read(metaKey))}catch{return true}}
 function status(message,bad=false){notify(message,bad)}
 function choose(local,remote){return new Promise(resolve=>{
  const box=document.getElementById('sessionGate');box.hidden=false;box.replaceChildren();
  const p=document.createElement('p');p.textContent='Na ovom uređaju postoji raniji rad koji nije prenesen, a nalog već ima drugi napredak. Obje kopije ostaju sačuvane. Odaberi s kojom želiš nastaviti.';box.append(p);
  for(const [label,data,value] of [['Nastavi napredak s naloga',remote,false],['Prenesi raniji rad s ovog uređaja',local,true]]){const b=document.createElement('button');b.textContent=label+' ('+Object.keys(data?.mastery||{}).length+' provjerenih pitanja)';b.onclick=()=>resolve(value);box.append(b)}
 })}
 async function prepare(){
  const run=async()=>{
  const remote=await request('GET');
  await lock(async()=>{
   const local=read(key),meta=read(metaKey);revision=remote.revision;resetEpoch=remote.resetEpoch||0;const reset=resetEpoch>(meta?.resetEpoch||0);
   let useLocal=!!local&&!remote.data&&!reset;
   if(!reset&&local&&remote.data&&serial(local)!==serial(remote.data)){
    const unsent=meta?pending(local,meta):work(local);
    if(unsent){useLocal=meta?.revision===remote.revision||await choose(local,remote.data)}
   }
   if(local&&serial(local)!==serial(remote.data))backup(local,'local');
   if(useLocal&&remote.data)backup(remote.data,'remote');
   if(!useLocal&&remote.data)localStorage.setItem(key,JSON.stringify({...remote.data,revision:crypto.randomUUID()}));
   localStorage.setItem(metaKey,JSON.stringify({revision,resetEpoch,localRevision:useLocal?null:read(key)?.revision??null}));
  });ready=true;
  };return navigator.locks?.request?navigator.locks.request(key+':cloud-upload',run):run();
 }
 async function send(){
  if(!ready||blocked)return false;
  // Separate network lock serializes tabs; the ordinary store keeps its own CAS.
  const run=async()=>{
   while(dirty()){
    const snapshot=read(key),data=clean(snapshot),meta=read(metaKey);if(!data)return true;
    if(meta.revision!==revision){blocked=true;status('Druga kartica je promijenila nalog. Osvježi stranicu; lokalna kopija je sačuvana.',true);return false}
    status('Lokalno sačuvano · prenos na nalog…');
    let result;
    try{result=await request('PUT',{revision,resetEpoch,data})}catch(e){
     if(e.status===409){
      // A response may have been lost after a successful write.
      const current=await request('GET');
      if(serial(current.data)===serial(data))result=current;
      else{blocked=true;status('Nalog ima noviji napredak. Osvježi stranicu da odabereš kopiju; ovaj rad je sačuvan lokalno.',true);return false}
     }else throw e;
    }
    revision=result.revision;
    localStorage.setItem(metaKey,JSON.stringify({revision,resetEpoch,localRevision:snapshot.revision}));
   }
   status('Napredak je sačuvan na nalogu. Možeš nastaviti na drugom uređaju.');return true;
  };
  try{return await (navigator.locks?.request?navigator.locks.request(key+':cloud-upload',run):run())}catch(e){
   if(e.status===401){blocked=true;status('Prijava je istekla. Rad je sačuvan na ovom uređaju; ponovo se prijavi da se prenese.',true)}
   else status(e.status===413?'Napredak je prevelik za slanje. Sačuvan je lokalno; obrati se nastavniku.':'Napredak je sačuvan na ovom uređaju, ali još nije prenesen na nalog. Provjeri internet.',true);
   return false;
  }
 }
 function flush(){clearTimeout(timer);if(!busy)busy=send().finally(()=>{busy=null});return busy.then(ok=>ok&&dirty()?flush():ok)}
 function schedule(){clearTimeout(timer);if(blocked)return;status('Lokalno sačuvano · čeka prenos na nalog…');timer=setTimeout(flush,300)}
 function makeStore(storage,k,initial,tell,locks){notify=tell;const local=VQP.makeStore(storage,k,initial,(message,bad)=>{if(bad)tell(message,bad)},locks);return {...local,async persist(...args){const ok=await local.persist(...args);if(ok)schedule();return ok}}}
 window.addEventListener('online',()=>flush());
 setInterval(()=>{if(ready&&!blocked&&dirty())flush()},15000);
 window.addEventListener('beforeunload',e=>{if(ready&&dirty()){e.preventDefault();e.returnValue=''}});
 return {prepare,makeStore,flush};
})();
(async()=>{
 const gate=document.getElementById('sessionGate'),main=document.querySelector('main');main.hidden=true;gate.hidden=false;gate.textContent='Učitavanje napretka s naloga…';
 try{await VQC.prepare();const script=document.createElement('script');script.src='/js/app.js';script.onload=()=>{main.hidden=false;saveProgress().then(()=>VQC.flush())};script.onerror=()=>{gate.hidden=false;gate.textContent='Kviz nije učitan. Osvježi stranicu; napredak je sačuvan.'};document.body.append(script)}
 catch{gate.replaceChildren();const p=document.createElement('p');p.textContent='Napredak nije učitan. Provjeri internet i prijavu; postojeći rad nije obrisan.';const b=document.createElement('button');b.textContent='Pokušaj ponovo';b.onclick=()=>location.reload();const a=document.createElement('a');a.href='/login';a.textContent='Ponovo se prijavi';gate.append(p,b,a)}
})();
`;

/* Anonimni lokalni profili; nisu korisnički računi niti sigurnosna prijava. */
const VQS=(()=>{
  const PROFILE='vjeronauka-local-profile',LIST='vjeronauka-local-profiles',OUT='vjeronauka-signed-out';
  const valid=id=>id==='legacy'||/^p-[a-zA-Z0-9-]+$/.test(id||'');
  function read(key){try{return localStorage.getItem(key)}catch{return null}}
  const current=valid(read(PROFILE))?read(PROFILE):'legacy';
  function profiles(){let ids;try{ids=JSON.parse(read(LIST))}catch{}return [...new Set(['legacy',...(Array.isArray(ids)?ids.filter(valid):[]),current])]}
  const storageKey=current==='legacy'?'vjeronauka-kviz-v2':'vjeronauka-kviz-v2:'+current;
  function mount({save}){
    const get=id=>document.getElementById(id),gate=get('sessionGate'),main=document.querySelector('main');
    function lock(){
      gate.hidden=false;main.hidden=true;
      for(const id of ['signOut','boardToggle','logout'])get(id).hidden=true;
      get('localProfile').replaceChildren();
      profiles().forEach((id,i)=>{const option=document.createElement('option');option.value=id;option.textContent='Učenik '+(i+1);get('localProfile').append(option)});
      get('localProfile').value=current;
      get('signIn').focus();
    }
    function select(id,isNew){
      try{
        if(isNew)localStorage.setItem(LIST,JSON.stringify([...profiles(),id]));
        localStorage.setItem(PROFILE,id);
        localStorage.removeItem(OUT);
        location.reload();
      }catch{get('sessionError').textContent='Pohrana nije dostupna. Omogući lokalnu pohranu da razdvojiš učenike.'}
    }
    get('signOut').onclick=async()=>{
      if(!await save())return;
      try{localStorage.setItem(OUT,'1');lock()}
      catch{get('storageStatus').textContent='Odjava nije sačuvana. Izvezi napredak prije zatvaranja.'}
    };
    get('signIn').onclick=()=>select(get('localProfile').value,false);
    get('newLearner').onclick=()=>select('p-'+VQP.uid(),true);
    window.addEventListener('storage',event=>{
      if(event.key===OUT&&event.newValue==='1')lock();
      if(event.key===PROFILE&&event.newValue!==current)location.reload();
    });
    if(read(OUT)==='1')lock();
  }
  return {storageKey,mount};
})();

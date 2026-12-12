export const loginHTML=`<!doctype html><html lang="bs"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Prijava · Vjeronauka</title><link rel="stylesheet" href="/css/styles.css"><script src="/auth/login.js" defer></script></head><body><div class="wrap"><div class="card"><span class="eyebrow">Vjeronauka · VIII razred</span><h1>Prijava učenika</h1><p>Unesi korisničko ime i lozinku koje ti je dodijelio nastavnik.</p><form id="accountLogin"><label class="field" for="username">Korisničko ime</label><input id="username" name="username" type="text" autocomplete="username" autocapitalize="none" spellcheck="false" maxlength="32" required><label class="field" for="password">Lozinka</label><input id="password" name="password" type="password" autocomplete="current-password" maxlength="128" required><button id="showPassword" type="button" class="ghost small" aria-pressed="false">Prikaži lozinku</button><button id="submitLogin" class="wide" type="submit">Prijavi se</button><p id="loginError" role="alert"></p></form><p class="small muted"><a href="/nastavnik/prijava">Prijava nastavnika</a>. Prijava vrijedi do 8 sati. Nova prijava na drugom uređaju odjavljuje prethodnu. Za ovu verziju potrebna je internetska veza. Napredak se čuva uz nalog. Prije promjene uređaja sačekaj poruku da je napredak sačuvan na nalogu.</p></div></div></body></html>`;
export const loginScript=String.raw`
const form=document.getElementById('accountLogin'),error=document.getElementById('loginError');
document.getElementById('showPassword').onclick=()=>{const p=document.getElementById('password'),b=document.getElementById('showPassword');p.type=p.type==='password'?'text':'password';b.textContent=p.type==='text'?'Sakrij lozinku':'Prikaži lozinku';b.setAttribute('aria-pressed',String(p.type==='text'))};
form.onsubmit=async event=>{event.preventDefault();const button=document.getElementById('submitLogin');button.disabled=true;error.textContent='';try{
 const r=await fetch('/api/login',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','X-VQ-Request':'1'},body:JSON.stringify({username:form.username.value,password:form.password.value})});const data=await r.json();
 if(!r.ok)throw Error(data.error||'Prijava nije dostupna.');
 document.getElementById('password').value='';try{localStorage.setItem('vq-account-event',String(Date.now()))}catch{}location.replace('/'+location.search);
}catch(e){error.textContent=e.message==='Failed to fetch'?'Provjeri internetsku vezu i pokušaj ponovo.':e.message}finally{button.disabled=false}};
if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))).catch(()=>{});
if('caches' in window)caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('vjeronauka-v2-')).map(k=>caches.delete(k)))).catch(()=>{});
`;
export const sessionScript=String.raw`
const VQS=(()=>{
 const account=document.querySelector('meta[name="vq-account"]').content;
 if(!/^(?:[1-9]|[1-6][0-9]|70)$/.test(account))throw Error('Nalog nije potvrđen');
 const storageKey='vjeronauka-kviz-v2:account-'+account;
 function mount({save}){
  const get=id=>document.getElementById(id);get('sessionGate').hidden=true;
  let locked=false;
  function lock(message){if(locked)return;locked=true;document.querySelector('main').hidden=true;get('signOut').hidden=true;const box=get('sessionGate');box.replaceChildren();box.hidden=false;const p=document.createElement('p');p.textContent=message;const a=document.createElement('a');a.href='/login';a.textContent='Ponovo se prijavi';box.append(p,a)}
  get('signOut').textContent='Odjavi se · učenik '+account;
  get('signOut').onclick=async()=>{if(!await save()||!await VQC.flush())return;try{const r=await fetch('/api/logout',{method:'POST',headers:{'X-VQ-Request':'1'},credentials:'same-origin'});if(!r.ok)throw Error();try{localStorage.setItem('vq-account-event',String(Date.now()))}catch{}location.replace('/login')}catch{get('storageStatus').textContent='Odjava nije uspjela. Provjeri internet i pokušaj ponovo.'}};
  async function check(){if(locked)return;try{const r=await fetch('/api/session',{cache:'no-store',credentials:'same-origin'});if(!r.ok||String((await r.json()).id)!==account)lock('Prijava je istekla ili je nalog prijavljen na drugom uređaju. Napredak na ovom pregledniku je sačuvan.')}catch{get('storageStatus').textContent='Nema internetske veze. Lokalni napredak se čuva; ponovo poveži internet.'}}
  window.addEventListener('storage',e=>{if(e.key==='vq-account-event'){lock('Prijava je promijenjena u drugoj kartici. Ponovo otvori svoj nalog.')}});
  window.addEventListener('pageshow',e=>{if(e.persisted)check()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});setInterval(check,30000);check();
  const intro=document.querySelector('#login > p.muted');if(intro)intro.textContent='Prijavljen je učenik '+account+'. Napredak se automatski čuva uz nalog. Na drugom uređaju prijavi se istim korisničkim imenom.';
  if('serviceWorker' in navigator)navigator.serviceWorker.getRegistrations().then(rs=>Promise.all(rs.map(r=>r.unregister()))).catch(()=>{});
 }
 return {storageKey,mount};
})();
`;
export const retireServiceWorker=String.raw`
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith('vjeronauka-v2-'))await caches.delete(key);await self.clients.claim();for(const client of await self.clients.matchAll({type:'window'}))await client.navigate(client.url);await self.registration.unregister()})()));
`;

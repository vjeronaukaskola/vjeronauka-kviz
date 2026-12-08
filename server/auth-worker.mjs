import {json,login,logout,session} from './auth.mjs';
import {loginHTML,loginScript,sessionScript,retireServiceWorker} from './login-page.mjs';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
const text=(body,type='text/html; charset=utf-8',status=200)=>new Response(body,{status,headers:{...headers,'Content-Type':type}});
const js=body=>text(body,'application/javascript; charset=utf-8');
export default {
 async fetch(request,env){
  const url=new URL(request.url),p=url.pathname;
  try{
   if(p==='/api/health'){if(request.method!=='GET')return json({error:'method_not_allowed'},405);await env.DB.prepare('SELECT 1 AS connected').first();return json({status:'ok',database:'connected',authentication:'enabled'})}
   if(p==='/api/login')return request.method==='POST'?await login(request,env.DB):json({error:'method_not_allowed'},405);
   if(p==='/api/logout')return request.method==='POST'?await logout(request,env.DB):json({error:'method_not_allowed'},405);
   if(p==='/sw.js')return js(retireServiceWorker);
   if(p==='/auth/login.js')return js(loginScript);
   if(p==='/login')return text(loginHTML);
   if(p==='/css/styles.css')return env.ASSETS.fetch(request);
   const user=await session(request,env.DB);
   if(p==='/api/session')return user?json({id:user.id,username:user.username}):json({error:'unauthorized'},401);
   if(p.startsWith('/api/'))return json({error:'not_found'},404);
   if(!user){if(p==='/'||p==='/index.html')return text(loginHTML);return json({error:'unauthorized'},401)}
   if(request.method!=='GET'&&request.method!=='HEAD')return json({error:'method_not_allowed'},405);
   if(p==='/js/session.js')return js(sessionScript);
   const asset=await env.ASSETS.fetch(request);
   if(p==='/'||p==='/index.html'){
    let html=await asset.text();html=html.replace('</head>',`<meta name="vq-account" content="${user.id}"></head>`);
    return text(html.replace('Napredak ostaje na ovom pregledniku, bez korisničkog računa.','Napredak je odvojen po učeničkom nalogu na ovom pregledniku.'));
   }
   if(p==='/js/app.js'){
    const code=await asset.text();const needle="if((location.protocol==='https:'";
    if(!code.includes(needle))throw Error('Service worker registration marker missing');
    return js(code.replace(needle,"if(false&&(location.protocol==='https:'"));
   }
   const response=new Response(asset.body,asset);for(const [key,value] of Object.entries(headers))response.headers.set(key,value);return response;
  }catch{return json({error:'Prijava trenutno nije dostupna. Pokušaj kasnije.'},503)}
 }
};

import {assignmentSubmissions} from './submissions.mjs';
import {ensureAdmin} from './admin-schema.mjs';
import {adminAPI,studentAssignments} from './admin-api.mjs';
import {teacherSession,teacherLogin,teacherLogout,teacherCookie} from './teacher-auth.mjs';
import {teacherHTML,teacherLoginHTML,teacherScript,assignmentScript} from './teacher-page.mjs';
import {progress,progressSchema} from './progress.mjs';
import {cloudScript} from './cloud-progress.mjs';
import {json,login,logout,session} from './auth.mjs';
import {loginHTML,loginScript,sessionScript,retireServiceWorker} from './login-page.mjs';
const headers={'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'"};
const text=(body,type='text/html; charset=utf-8',status=200)=>new Response(body,{status,headers:{...headers,'Content-Type':type}});
const js=body=>text(body,'application/javascript; charset=utf-8');
export default {
 async fetch(request,env){
  const url=new URL(request.url),p=url.pathname;
  try{
   await env.DB.prepare(progressSchema).run();await ensureAdmin(env.DB);
   if(p==='/api/health'){if(request.method!=='GET')return json({error:'method_not_allowed'},405);await env.DB.prepare('SELECT 1 AS connected').first();return json({status:'ok',database:'connected',authentication:'enabled',progress:'account-sync-v1',version:'2.1.1'})}
   if(p==='/api/login'){if(request.method!=='POST')return json({error:'method_not_allowed'},405);const result=await login(request,env.DB);if(result.ok){const {id}=await result.clone().json();await env.DB.prepare('INSERT INTO quiz_student_control(user_id,last_login) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET last_login=excluded.last_login').bind(id,Date.now()).run();const priorTeacher=await teacherSession(request,env);if(priorTeacher)await env.DB.prepare('DELETE FROM quiz_teacher_sessions WHERE token_hash=?').bind(priorTeacher.token_hash).run();result.headers.append('Set-Cookie',teacherCookie('',0))}return result;}
   if(p==='/api/logout')return request.method==='POST'?await logout(request,env.DB):json({error:'method_not_allowed'},405);
   if(p==='/sw.js')return js(retireServiceWorker);
   if(p==='/auth/login.js')return js(loginScript);
   if(p==='/auth/teacher-login.js')return js(loginScript.replace("'/api/login'","'/api/teacher/login'").replace("location.replace('/'+location.search)","location.replace('/nastavnik')"));
   if(p==='/nastavnik/prijava')return text(teacherLoginHTML);
   if(p==='/api/teacher/login')return request.method==='POST'?await teacherLogin(request,env):json({error:'method_not_allowed'},405);
   if(p==='/api/teacher/logout')return request.method==='POST'?await teacherLogout(request,env):json({error:'method_not_allowed'},405);
   if(p.startsWith('/api/admin/'))return await adminAPI(request,env);
   if(p==='/nastavnik'||p==='/js/teacher.js'){if(!await teacherSession(request,env))return p==='/nastavnik'?new Response(null,{status:303,headers:{Location:'/nastavnik/prijava','Cache-Control':'no-store'}}):json({error:'forbidden'},403);return p==='/nastavnik'?text(teacherHTML):js(teacherScript);}
   if(p==='/login')return text(loginHTML);
   if(p==='/css/styles.css')return env.ASSETS.fetch(request);
   const user=await session(request,env.DB);
   if(p==='/api/submissions')return await assignmentSubmissions(request,env.DB,user);
   if(p==='/api/assignments')return request.method==='GET'?await studentAssignments(env.DB,user):json({error:'method_not_allowed'},405);
   if(p==='/api/session')return user?json({id:user.id,username:user.username,role:'student'}):json({error:'unauthorized'},401);
   if(p==='/api/progress')return await progress(request,env.DB,user);
   if(p.startsWith('/api/'))return json({error:'not_found'},404);
   if(!user){if(p==='/'||p==='/index.html')return text(loginHTML);return json({error:'unauthorized'},401)}
   if(request.method!=='GET'&&request.method!=='HEAD')return json({error:'method_not_allowed'},405);
   if(p==='/js/cloud-progress.js')return js(cloudScript);
   if(p==='/js/session.js')return js(sessionScript+assignmentScript);
   const asset=await env.ASSETS.fetch(request);
   if(p==='/'||p==='/index.html'){
    let html=await asset.text();html=html.replace('</head>',`<meta name="vq-account" content="${user.id}"></head>`);
    html=html.replace('Priprema za takmičenje · 2.1','Priprema za takmičenje · 2.1.1').replace('Vjeronauka 2.1</span>','Vjeronauka 2.1.1</span>');
    html=html.replace('src="js/app.js"','src="/js/cloud-progress.js"').replace('Obriši lokalni napredak','Obriši napredak naloga').replace('Odgovori se ne šalju na server. Napredak se čuva samo u lokalnoj pohrani preglednika. Na zajedničkom uređaju obriši napredak nakon korištenja.','Napredak se čuva uz učenički nalog na serveru i u lokalnoj rezervnoj kopiji. Na zajedničkom uređaju odjavi se nakon korištenja.');
    return text(html.replace('Napredak ostaje na ovom pregledniku, bez korisničkog računa.','Napredak se čuva uz učenički nalog i prenosi između uređaja.'));
   }
   if(p==='/js/app.js'){
    const code=await asset.text();const needle="if((location.protocol==='https:'";
    if(!code.includes(needle))throw Error('Service worker registration marker missing');
    return js(code.replace(needle,"if(false&&(location.protocol==='https:'").replace("VQP.makeStore(","VQC.makeStore(").replace("applyBoard();show('login');initializing=false;", "const assignedKind=new URLSearchParams(location.search).get('zadatak');if(requestedLesson&&['quiz','practice','cloze'].includes(assignedKind)&&lessons.some(l=>l.id===requestedLesson))last={lessonId:requestedLesson,screen:assignedKind};applyBoard();show('login');initializing=false;").replace("Trajno obrisati sav napredak i rezervne kopije ovog kviza na pregledniku?","Obrisati napredak ovog naloga na svim uređajima? Lokalna rezervna kopija ostaje na drugim uređajima."));
   }
   const response=new Response(asset.body,asset);for(const [key,value] of Object.entries(headers))response.headers.set(key,value);return response;
  }catch(e){if(Number.isInteger(e.status)&&e.status>=400&&e.status<500)return json({error:e.message},e.status);return json({error:'Usluga trenutno nije dostupna. Pokušaj kasnije.'},503)}
 }
};

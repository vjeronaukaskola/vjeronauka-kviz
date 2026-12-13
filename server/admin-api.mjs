import {submissionReview} from './submissions.mjs';
import {json,passwordHash,randomHex} from './auth.mjs';
import {audit,readBody,teacherSession} from './teacher-auth.mjs';
import {catalog} from './catalog.mjs';
const fail=(message,status=400)=>{throw Object.assign(Error(message),{status})};
const all=async(db,sql,...args)=>(await db.prepare(sql).bind(...args).all()).results;
const studentId=v=>Number.isInteger(v)&&v>=1&&v<=70;
const text=(v,max)=>typeof v==='string'&&v.trim().length>0&&v.trim().length<=max;
const blank=()=>({version:2,last:null,mastery:{},lessons:{},extra:{solved:{},history:[],attempts:{},review:null,board:false}});
function date(value,fallback){if(!value)return fallback;const n=Date.parse(value);if(!Number.isFinite(n))fail('Neispravan datum.');return n}
export function csv(rows){const cell=v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'};return '\uFEFF'+rows.map(r=>r.map(cell).join(';')).join('\r\n')}
export function report(users,progress,activity,params){
 const from=date(params.get('from'),-Infinity),to=date(params.get('to'),Infinity);if(from>to)fail('Početni datum je poslije završnog.');
 const selectedUser=params.get('student'),selectedClass=params.get('class'),selectedLesson=params.get('lesson');
 if(selectedUser&&!studentId(Number(selectedUser)))fail('Neispravan učenik.');if(selectedLesson&&!catalog.some(l=>l.id===selectedLesson))fail('Nepoznata lekcija.');
 const records=new Map(progress.map(p=>[p.user_id,p])),times=new Map(activity.map(a=>[a.user_id+':'+a.lesson_id,a.updated_at])),rows=[],history=[];
 for(const u of users){if(selectedUser&&u.id!==Number(selectedUser)||selectedClass&&u.class_id!==selectedClass)continue;const record=records.get(u.id);let data={};try{data=JSON.parse(record?.payload||'{}')}catch{}
  for(const l of catalog){if(selectedLesson&&l.id!==selectedLesson)continue;const updatedAt=times.get(u.id+':'+l.id)??record?.updated_at??null;
   const attempts=(Array.isArray(data.extra?.history)?data.extra.history:[]).filter(h=>h.lessonId===l.id&&['standard','random','wrong'].includes(h.kind)&&Number.isInteger(h.total)&&h.total>0&&h.total<=l.questions.length&&Number.isInteger(h.checked)&&h.checked===h.total&&Number.isInteger(h.correct)&&h.correct>=0&&h.correct<=h.total&&Number.isFinite(Date.parse(h.date)));
   for(const h of attempts)if(Date.parse(h.date)>=from&&Date.parse(h.date)<=to)history.push({id:h.id,lessonId:l.id,kind:h.kind,total:h.total,checked:h.checked,correct:h.correct,date:h.date,student:u.username,lesson:l.title});
   if((from!==-Infinity||to!==Infinity)&&(updatedAt===null||updatedAt<from||updatedAt>to))continue;
   const checked=l.questions.filter(id=>typeof data.mastery?.[id]==='boolean').length,correct=l.questions.filter(id=>data.mastery?.[id]===true).length;
   rows.push({studentId:u.id,student:u.username,className:u.class_name||'Bez odjeljenja',lessonId:l.id,lesson:l.title,total:l.questions.length,checked,correct,wrong:checked-correct,unanswered:l.questions.length-checked,ordering:l.exercises.filter(id=>data.extra?.solved?.[id]===true).length,cloze:l.cloze.filter(id=>data.extra?.solved?.[id]===true).length,exercises:l.exercises.length,attempts:attempts.length,best:attempts.filter(h=>h.kind!=='wrong'&&h.total===l.questions.length).reduce((n,h)=>Math.max(n,h.correct),-1),updatedAt});
  }
 }
 return {rows,history};
}
const usersSQL=`SELECT u.id,u.username,u.active,m.class_id,c.name AS class_name,s.last_login,p.updated_at AS last_save,p.revision FROM quiz_users u LEFT JOIN quiz_class_members m ON m.user_id=u.id LEFT JOIN quiz_classes c ON c.id=m.class_id LEFT JOIN quiz_student_control s ON s.user_id=u.id LEFT JOIN quiz_progress p ON p.user_id=u.id ORDER BY u.id`;
export async function studentAssignments(db,user){if(!user||user.role==='teacher')return json({error:'unauthorized'},401);const items=await all(db,`SELECT a.id,a.title,a.lesson_id,a.kind,a.due_at,a.active FROM quiz_assignments a WHERE (a.active=1 AND (a.user_id=? OR a.class_id IN(SELECT class_id FROM quiz_class_members WHERE user_id=?))) OR EXISTS(SELECT 1 FROM quiz_assignment_submissions s WHERE s.assignment_id=a.id AND s.user_id=?) ORDER BY a.created_at DESC`,user.id,user.id,user.id);return json({items})}

export async function adminAPI(req,env){
 const teacher=await teacherSession(req,env);if(!teacher)return json({error:'Pristup je dozvoljen samo nastavniku.'},403);
 const db=env.DB,url=new URL(req.url),path=url.pathname;
 if(path==='/api/admin/submissions')return submissionReview(req,db);
 if(req.method==='GET'){
  if(path==='/api/admin/session')return json({role:'teacher',username:'nastavnik'});
  if(path==='/api/admin/overview')return json({version:'2.1.1',role:'teacher',users:await all(db,usersSQL),classes:await all(db,'SELECT * FROM quiz_classes ORDER BY name'),assignments:await all(db,'SELECT * FROM quiz_assignments ORDER BY created_at DESC'),lessons:catalog.map(l=>({id:l.id,title:l.title}))});
  if(path==='/api/admin/audit'){const before=Number(url.searchParams.get('before')||Date.now()+1);if(!Number.isFinite(before))fail('Neispravan datum.');const cursor=url.searchParams.get('cursor')||'~';if(cursor.length>100)fail('Neispravan pokazivač.');return json({items:await all(db,'SELECT * FROM quiz_admin_audit WHERE created_at<? OR (created_at=? AND id<?) ORDER BY created_at DESC,id DESC LIMIT 200',before,before,cursor)})}
  if(path==='/api/admin/results'||path==='/api/admin/results.csv'){
   const result=report(await all(db,usersSQL),await all(db,'SELECT user_id,payload,updated_at FROM quiz_progress'),await all(db,'SELECT * FROM quiz_lesson_activity'),url.searchParams);
   if(path.endsWith('.csv')){const rows=[['Učenik','Odjeljenje','Lekcija','Tačno','Netačno','Neodgovoreno','Ukupno','Slaganje','Dopune','Najbolji puni rezultat','Završeni pokušaji','Posljednje čuvanje'],...result.rows.map(r=>[r.student,r.className,r.lesson,r.correct,r.wrong,r.unanswered,r.total,r.ordering+'/'+r.exercises,r.cloze+'/'+r.exercises,r.best<0?'':r.best+'/'+r.total,r.attempts,r.updatedAt?new Date(r.updatedAt).toISOString():''])];await audit(db,'export_csv','results',{rows:result.rows.length,filters:Object.fromEntries(url.searchParams)}).run();return new Response(csv(rows),{headers:{'Content-Type':'text/csv; charset=utf-8','Content-Disposition':'attachment; filename="vjeronauka-rezultati.csv"','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}})}return json(result);
  }
  return json({error:'not_found'},404);
 }
 if(req.method!=='POST')return json({error:'method_not_allowed'},405);
 const body=await readBody(req);
 if(path==='/api/admin/student'){
  if(!studentId(body.id))fail('Neispravan učenik.');const u=await db.prepare('SELECT id,active FROM quiz_users WHERE id=?').bind(body.id).first();if(!u)fail('Nalog ne postoji.',404);
  if(body.action==='password'){
   if(typeof body.password!=='string'||body.password.length<16||body.password.length>128)fail('Nova šifra mora imati 16–128 znakova.');const salt=randomHex(16),hash=await passwordHash(body.password,salt);
   await db.batch([db.prepare('UPDATE quiz_users SET salt=?,password_hash=?,attempts=0,window_start=0 WHERE id=?').bind(salt,hash,u.id),db.prepare('DELETE FROM quiz_sessions WHERE user_id=?').bind(u.id),audit(db,'student_password',u.id,{sessionsRevoked:true})]);
  }else if(body.action==='active'){
   if(typeof body.active!=='boolean')fail('Neispravno stanje naloga.');await db.batch([db.prepare('UPDATE quiz_users SET active=? WHERE id=?').bind(Number(body.active),u.id),db.prepare('DELETE FROM quiz_sessions WHERE user_id=?').bind(u.id),audit(db,'student_active',u.id,{before:!!u.active,after:body.active})]);
  }else if(body.action==='reset'){
   if(body.confirm!=='RESET ucenik'+String(u.id).padStart(2,'0'))fail('Potvrda resetovanja nije ispravna.');const now=Date.now(),id=crypto.randomUUID();
   await db.batch([
    db.prepare('INSERT INTO quiz_reset_backups(id,user_id,payload,revision,created_at) SELECT ?,user_id,payload,revision,? FROM quiz_progress WHERE user_id=?').bind(id,now,u.id),
    db.prepare('INSERT INTO quiz_student_control(user_id,reset_epoch) VALUES(?,1) ON CONFLICT(user_id) DO UPDATE SET reset_epoch=reset_epoch+1').bind(u.id),
    db.prepare('INSERT INTO quiz_progress(user_id,revision,payload,updated_at) VALUES(?,1,?,?) ON CONFLICT(user_id) DO UPDATE SET revision=revision+1,payload=excluded.payload,updated_at=excluded.updated_at').bind(u.id,JSON.stringify(blank()),now),
    db.prepare('DELETE FROM quiz_lesson_activity WHERE user_id=?').bind(u.id),db.prepare('DELETE FROM quiz_sessions WHERE user_id=?').bind(u.id),audit(db,'student_reset',u.id,{backupId:id})]);
  }else fail('Nepoznata radnja.');return json({ok:true});
 }
 if(path==='/api/admin/classes'){
  if(!text(body.name,80))fail('Unesite naziv odjeljenja do 80 znakova.');const id=crypto.randomUUID();
  if(await db.prepare('SELECT id FROM quiz_classes WHERE name=?').bind(body.name.trim()).first())fail('Odjeljenje već postoji.',409);
  await db.batch([db.prepare('INSERT INTO quiz_classes(id,name,created_at) VALUES(?,?,?)').bind(id,body.name.trim(),Date.now()),audit(db,'class_create',id,{name:body.name.trim()})]);return json({ok:true,id});
 }
 if(path==='/api/admin/membership'){
  if(!studentId(body.id))fail('Neispravan učenik.');if(body.classId!==null&&(typeof body.classId!=='string'||!await db.prepare('SELECT id FROM quiz_classes WHERE id=?').bind(body.classId).first()))fail('Odjeljenje ne postoji.');
  const old=await db.prepare('SELECT class_id FROM quiz_class_members WHERE user_id=?').bind(body.id).first();
  await db.batch([body.classId===null?db.prepare('DELETE FROM quiz_class_members WHERE user_id=?').bind(body.id):db.prepare('INSERT INTO quiz_class_members(user_id,class_id) VALUES(?,?) ON CONFLICT(user_id) DO UPDATE SET class_id=excluded.class_id').bind(body.id,body.classId),audit(db,'class_membership',body.id,{before:old?.class_id??null,after:body.classId})]);return json({ok:true});
 }
 if(path==='/api/admin/assignments'){
  if(body.action==='close'){
   const a=await db.prepare('SELECT id FROM quiz_assignments WHERE id=?').bind(body.id).first();if(!a)fail('Zadatak ne postoji.',404);await db.batch([db.prepare('UPDATE quiz_assignments SET active=0 WHERE id=?').bind(a.id),audit(db,'assignment_close',a.id,{})]);return json({ok:true});
  }
  if(!text(body.title,160)||!catalog.some(l=>l.id===body.lessonId)||!['quiz','practice','cloze'].includes(body.kind))fail('Provjerite naslov, lekciju i vrstu zadatka.');
  const user=body.userId??null,group=body.classId??null;if((user===null)===(group===null))fail('Odaberite učenika ili odjeljenje.');
  if(user!==null&&(!studentId(user)||!await db.prepare('SELECT id FROM quiz_users WHERE id=?').bind(user).first()))fail('Nepoznat učenik.');
  if(group!==null&&(typeof group!=='string'||!await db.prepare('SELECT id FROM quiz_classes WHERE id=?').bind(group).first()))fail('Nepoznato odjeljenje.');
  const due=body.dueAt?date(body.dueAt,null):null,id=crypto.randomUUID();await db.batch([db.prepare('INSERT INTO quiz_assignments(id,title,lesson_id,kind,user_id,class_id,due_at,created_at) VALUES(?,?,?,?,?,?,?,?)').bind(id,body.title.trim(),body.lessonId,body.kind,user,group,due,Date.now()),audit(db,'assignment_create',id,{lessonId:body.lessonId,userId:user,classId:group,kind:body.kind})]);return json({ok:true,id});
 }
 return json({error:'not_found'},404);
}

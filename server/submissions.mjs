import {json} from './auth.mjs';
import {readBody} from './teacher-auth.mjs';
import {submissionData} from './submission-data.mjs';
const fail=(message,status=400)=>{throw Object.assign(Error(message),{status})};
export function gradeSnapshot(assignment,snapshot){
 const lesson=submissionData.find(l=>l.id===assignment.lesson_id);if(!lesson||!snapshot||typeof snapshot!=='object')fail('Neispravan rad.');
 let correct=0,answered=0,total=0;const details=[];
 if(assignment.kind==='quiz'){
  for(const q of lesson.questions){const a=snapshot.answers?.[q.id];if(a!==null&&a!==undefined&&(!Number.isInteger(a)||a<0||a>=q.opts.length))fail('Neispravan odgovor.');const present=Number.isInteger(a),ok=present&&a===q.correct;total++;answered+=Number(present);correct+=Number(ok);details.push({title:q.q,answer:present?q.opts[a]:'',expected:q.opts[q.correct],correct:Number(ok),total:1,answered:Number(present)})}
 }else{
  for(const e of lesson.exercises){const entry=snapshot.exercises?.[e.id],expected=assignment.kind==='practice'?e.parts:e.gaps.map(i=>e.parts[i].replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,''));const values=entry?.words??[];if(!Array.isArray(values)||values.length>expected.length||values.some(w=>w!==null&&typeof w!=='string'||typeof w==='string'&&w.length>500))fail('Neispravan tekst.');let n=0,a=0;const norm=s=>String(s??'').toLocaleLowerCase('bs').normalize('NFD').replace(/\p{M}/gu,'').replace(/đ/g,'d').replace(/[^\p{L}\p{N}\s]/gu,'').replace(/\s+/g,' ').trim();
   expected.forEach((word,i)=>{if(values[i])a++;if(values[i]&&(assignment.kind==='practice'?values[i]===word:norm(values[i])===norm(word)))n++});
   // Revealed solutions are recorded, but never credited as independent work.
   if(entry?.revealed)n=0;total+=expected.length;answered+=a;correct+=n;details.push({title:e.title,answer:values.map(v=>v||'___').join(' '),expected:expected.join(' '),correct:n,total:expected.length,answered:a,revealed:!!entry?.revealed});
  }
 }
 return {correct,total,answered,details};
}
const access=`(a.user_id=? OR a.class_id IN(SELECT class_id FROM quiz_class_members WHERE user_id=?))`;
export async function assignmentSubmissions(req,db,user){
 if(!user)return json({error:'unauthorized'},401);
 if(req.method==='GET'){
  const id=new URL(req.url).searchParams.get('assignment');const rows=await db.prepare('SELECT id,assignment_id,attempt,correct,total,answered,submitted_at,late,status,grade,feedback,reviewed_at FROM quiz_assignment_submissions WHERE user_id=? AND assignment_id=? ORDER BY attempt DESC').bind(user.id,id).all();return json({items:rows.results});
 }
 if(req.method!=='POST')return json({error:'method_not_allowed'},405);
 const body=await readBody(req,200000);if(typeof body.assignmentId!=='string'||!Number.isSafeInteger(body.expectedAttempt)||body.expectedAttempt<0)fail('Neispravan zadatak.');
 const a=await db.prepare(`SELECT a.* FROM quiz_assignments a WHERE a.id=? AND ${access}`).bind(body.assignmentId,user.id,user.id).first();if(!a)fail('Zadatak nije dodijeljen ovom nalogu.',403);if(!a.active)fail('Zadatak je zatvoren.',409);
 const latest=await db.prepare('SELECT * FROM quiz_assignment_submissions WHERE assignment_id=? AND user_id=? ORDER BY attempt DESC LIMIT 1').bind(a.id,user.id).first();
 if(latest&&latest.status!=='returned')return json({ok:true,id:latest.id,alreadySubmitted:true});
 if((latest?.attempt||0)!==body.expectedAttempt)fail('Predaja je promijenjena. Osvježi zadatak.',409);
 const result=gradeSnapshot(a,body.snapshot),attempt=(latest?.attempt||0)+1,now=Date.now(),id=crypto.randomUUID();
 await db.prepare(`INSERT OR IGNORE INTO quiz_assignment_submissions(id,assignment_id,user_id,attempt,snapshot,correct,total,answered,submitted_at,late)
 SELECT ?,a.id,?,?,?,?,?,?,?,? FROM quiz_assignments a JOIN quiz_users u ON u.id=? JOIN quiz_sessions s ON s.user_id=u.id WHERE a.id=? AND a.active=1 AND u.active=1 AND s.token_hash=? AND s.expires_at>? AND ${access} AND (?=0 OR EXISTS(SELECT 1 FROM quiz_assignment_submissions prior WHERE prior.assignment_id=a.id AND prior.user_id=u.id AND prior.attempt=? AND prior.status='returned'))`).bind(id,user.id,attempt,JSON.stringify(result.details),result.correct,result.total,result.answered,now,Number(!!a.due_at&&now>a.due_at),user.id,a.id,user.token_hash,now,user.id,user.id,body.expectedAttempt,body.expectedAttempt).run();
 const stored=await db.prepare('SELECT id FROM quiz_assignment_submissions WHERE assignment_id=? AND user_id=? AND attempt=?').bind(a.id,user.id,attempt).first();if(!stored)fail('Prijava ili zadatak su promijenjeni. Osvježi stranicu.',409);return json({ok:true,id:stored.id});
}
export async function submissionReview(req,db){
 if(req.method==='GET'){
 const url=new URL(req.url),id=url.searchParams.get('id');
 if(id){const row=await db.prepare('SELECT s.*,u.username,a.title,a.kind,a.lesson_id FROM quiz_assignment_submissions s JOIN quiz_users u ON u.id=s.user_id JOIN quiz_assignments a ON a.id=s.assignment_id WHERE s.id=?').bind(id).first();if(!row)fail('Predaja nije pronađena.',404);return json({item:{...row,snapshot:JSON.parse(row.snapshot)}})}
 const assignment=url.searchParams.get('assignment');const rows=await db.prepare(`SELECT s.id,s.assignment_id,s.user_id,u.username,a.title,a.kind,s.attempt,s.correct,s.total,s.answered,s.submitted_at,s.late,s.status,s.grade,s.feedback,s.review_version FROM quiz_assignment_submissions s JOIN quiz_users u ON u.id=s.user_id JOIN quiz_assignments a ON a.id=s.assignment_id WHERE (? IS NULL OR a.id=?) ORDER BY s.submitted_at DESC`).bind(assignment,assignment).all();return json({items:rows.results});
 }
 if(req.method!=='POST')return json({error:'method_not_allowed'},405);const b=await readBody(req);if(!['graded','returned'].includes(b.status)||typeof b.feedback!=='string'||b.feedback.length>2000||!Number.isSafeInteger(b.reviewVersion)||b.status==='graded'&&(!Number.isInteger(b.grade)||b.grade<1||b.grade>5))fail('Odaberite ocjenu 1–5 ili vratite rad na doradu.');
 const now=Date.now(),auditId=crypto.randomUUID(),grade=b.status==='graded'?b.grade:null;
 await db.batch([db.prepare('UPDATE quiz_assignment_submissions SET status=?,grade=?,feedback=?,reviewed_at=?,review_version=review_version+1 WHERE id=? AND review_version=? AND NOT EXISTS(SELECT 1 FROM quiz_assignment_submissions newer WHERE newer.assignment_id=quiz_assignment_submissions.assignment_id AND newer.user_id=quiz_assignment_submissions.user_id AND newer.attempt>quiz_assignment_submissions.attempt)').bind(b.status,grade,b.feedback,now,b.id,b.reviewVersion),db.prepare(`INSERT INTO quiz_admin_audit(id,actor,action,target,detail,created_at) SELECT ?,'nastavnik','submission_review',id,?,? FROM quiz_assignment_submissions WHERE id=? AND review_version=? AND reviewed_at=? AND changes()=1`).bind(auditId,JSON.stringify({status:b.status,grade}),now,b.id,b.reviewVersion+1,now)]);
 if(!await db.prepare('SELECT id FROM quiz_admin_audit WHERE id=?').bind(auditId).first())fail('Rad je već izmijenjen ili postoji novija predaja. Osvježite pregled.',409);return json({ok:true});
}

import {cookie,digest,equal,json,passwordHash,randomHex,sameOrigin,session} from './auth.mjs';
export const TEACHER_COOKIE='__Host-vq-teacher';
export function credential(env){try{const c=JSON.parse(env.TEACHER_CREDENTIAL||'null');return /^[a-f0-9]{32}$/.test(c?.salt)&&/^[a-f0-9]{64}$/.test(c?.hash)?c:null}catch{return null}}
export const teacherCookie=(token,age=7200)=>cookie(token,age).replace('__Host-vq-session',TEACHER_COOKIE);
export async function teacherSession(req,env){
 if(!credential(env))return null;
 const token=(req.headers.get('Cookie')||'').split(';').map(s=>s.trim()).find(s=>s.startsWith(TEACHER_COOKIE+'='))?.slice(TEACHER_COOKIE.length+1);
 if(!/^[a-f0-9]{64}$/.test(token||''))return null;
 const row=await env.DB.prepare('SELECT token_hash FROM quiz_teacher_sessions WHERE token_hash=? AND credential_version=? AND expires_at>?').bind(await digest(token),await digest(env.TEACHER_CREDENTIAL),Date.now()).first();
 return row?{username:'nastavnik',role:'teacher',token_hash:row.token_hash}:null;
}
export async function readBody(req,max=8192){
 if(!sameOrigin(req))throw Object.assign(Error('Zahtjev nije dozvoljen.'),{status:403});
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))throw Object.assign(Error('Potreban je JSON.'),{status:415});
 const reader=req.body?.getReader(),chunks=[];let size=0;if(!reader)throw Object.assign(Error('Nedostaje sadržaj.'),{status:400});
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>max){await reader.cancel();throw Object.assign(Error('Zahtjev je prevelik.'),{status:413})}chunks.push(value)}
 let data;try{data=JSON.parse(await new Blob(chunks).text())}catch{throw Object.assign(Error('Neispravan JSON.'),{status:400})}
 if(!data||Array.isArray(data)||typeof data!=='object')throw Object.assign(Error('Neispravan zahtjev.'),{status:400});return data;
}
export async function teacherLogin(req,env){
 const data=await readBody(req,1024),c=credential(env);if(!c)return json({error:'Nastavnički nalog još nije aktiviran.'},503);
 const now=Date.now(),allowed=await env.DB.prepare('UPDATE quiz_teacher_limits SET attempts=CASE WHEN window_start<? THEN 1 ELSE attempts+1 END,window_start=CASE WHEN window_start<? THEN ? ELSE window_start END WHERE id=1 AND (window_start<? OR attempts<5) RETURNING attempts').bind(now-900000,now-900000,now,now-900000).first();
 if(!allowed)return json({error:'Previše pokušaja. Pokušajte za 15 minuta.'},429,{'Retry-After':'900'});
 if(data.username!=='nastavnik'||typeof data.password!=='string'||data.password.length>128||!equal(await passwordHash(data.password,c.salt),c.hash))return json({error:'Korisničko ime ili šifra nisu ispravni.'},401);
 const token=randomHex(32),student=await session(req,env.DB);await env.DB.batch([
 ...(student?[env.DB.prepare('DELETE FROM quiz_sessions WHERE token_hash=?').bind(student.token_hash)]:[]),
 env.DB.prepare('UPDATE quiz_teacher_limits SET attempts=0,window_start=0 WHERE id=1'),
 env.DB.prepare('DELETE FROM quiz_teacher_sessions WHERE expires_at<=? OR credential_version<>?').bind(now,await digest(env.TEACHER_CREDENTIAL)),
 env.DB.prepare('INSERT INTO quiz_teacher_sessions(token_hash,credential_version,expires_at) VALUES(?,?,?)').bind(await digest(token),await digest(env.TEACHER_CREDENTIAL),now+7200000),
 audit(env.DB,'teacher_login','nastavnik',{})]);
 const response=json({ok:true,role:'teacher'},200,{'Set-Cookie':teacherCookie(token)});response.headers.append('Set-Cookie',cookie('',0));return response;
}
export function audit(db,action,target,detail){return db.prepare('INSERT INTO quiz_admin_audit(id,actor,action,target,detail,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),'nastavnik',action,String(target),JSON.stringify(detail),Date.now())}
export async function teacherLogout(req,env){if(!sameOrigin(req))return json({error:'forbidden'},403);const who=await teacherSession(req,env);if(who)await env.DB.prepare('DELETE FROM quiz_teacher_sessions WHERE token_hash=?').bind(who.token_hash).run();return json({ok:true},200,{'Set-Cookie':teacherCookie('',0)})}

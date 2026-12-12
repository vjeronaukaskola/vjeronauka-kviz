import {json,sameOrigin} from './auth.mjs';
export const progressSchema=`CREATE TABLE IF NOT EXISTS quiz_progress (
 user_id INTEGER PRIMARY KEY REFERENCES quiz_users(id),
 revision INTEGER NOT NULL, payload TEXT NOT NULL, updated_at INTEGER NOT NULL
)`;
const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v);
export async function progress(request,db,user){
 if(!user)return json({error:'unauthorized'},401);
 if(!['GET','PUT'].includes(request.method))return json({error:'method_not_allowed'},405);
 let body;
 if(request.method==='PUT'){
  if(!sameOrigin(request))return json({error:'forbidden'},403);
  if(!request.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'content_type'},415);
  const reader=request.body?.getReader(),chunks=[];let size=0;
  if(!reader)return json({error:'invalid'},400);
  for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1500000){await reader.cancel();return json({error:'too_large'},413)}chunks.push(value)}
  try{body=JSON.parse(await new Blob(chunks).text())}catch{return json({error:'invalid'},400)}
  if(!object(body)||!Number.isSafeInteger(body.revision)||body.revision<0||!Number.isSafeInteger(body.resetEpoch??0)||(body.resetEpoch??0)<0||!object(body.data)||body.data.version!==2||!object(body.data.lessons)||!Object.keys(body.data.lessons).length||!object(body.data.mastery)||!object(body.data.extra))return json({error:'invalid_progress'},400);
 }
 // Additive and idempotent: existing accounts and progress are never recreated.
 await db.prepare(progressSchema).run();
 if(request.method==='GET'){
  const row=await db.prepare('SELECT revision,payload,updated_at FROM quiz_progress WHERE user_id=?').bind(user.id).first();
  const control=await db.prepare('SELECT reset_epoch FROM quiz_student_control WHERE user_id=?').bind(user.id).first();
  return json({...row?{revision:row.revision,data:JSON.parse(row.payload),updatedAt:row.updated_at}:{revision:0,data:null,updatedAt:null},resetEpoch:control?.reset_epoch||0});
 }
 const now=Date.now(),payload=JSON.stringify(body.data);
 // Compare-and-swap and recheck the session in the same SQL statement.
 const row=await db.prepare(`INSERT INTO quiz_progress(user_id,revision,payload,updated_at)
 SELECT ?,1,?,? WHERE (?=0 OR EXISTS(SELECT 1 FROM quiz_progress WHERE user_id=? AND revision=?)) AND EXISTS(SELECT 1 FROM quiz_sessions s JOIN quiz_users u ON u.id=s.user_id WHERE s.user_id=? AND s.token_hash=? AND s.expires_at>? AND u.active=1) AND COALESCE((SELECT reset_epoch FROM quiz_student_control WHERE user_id=?),0)=?
 ON CONFLICT(user_id) DO UPDATE SET revision=quiz_progress.revision+1,payload=excluded.payload,updated_at=excluded.updated_at
 WHERE quiz_progress.revision=? RETURNING revision,updated_at`).bind(user.id,payload,now,body.revision,user.id,body.revision,user.id,user.token_hash,now,user.id,body.resetEpoch??0,body.revision).first();
 if(!row)return json({error:'conflict'},409);
 return json({revision:row.revision,updatedAt:row.updated_at});
}

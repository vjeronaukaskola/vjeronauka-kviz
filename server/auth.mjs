export const COOKIE='__Host-vq-session';
export const HOURS=8;
export const hex=bytes=>Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('');
export const randomHex=n=>hex(crypto.getRandomValues(new Uint8Array(n)));
const encode=s=>new TextEncoder().encode(s);
export async function digest(value){return hex(new Uint8Array(await crypto.subtle.digest('SHA-256',encode(value))))}
export async function passwordHash(password,salt){
 const key=await crypto.subtle.importKey('raw',encode(password),'PBKDF2',false,['deriveBits']);
 return hex(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:encode(salt),iterations:100000},key,256)));
}
export function equal(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let diff=0;for(let i=0;i<a.length;i++)diff|=a.charCodeAt(i)^b.charCodeAt(i);return diff===0}
export function json(value,status=200,headers={}){return Response.json(value,{status,headers:{'Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers}})}
export function cookie(value,age=HOURS*3600){return `${COOKIE}=${value}; Path=/; Secure; HttpOnly; SameSite=Strict; Max-Age=${age}`}
export function sameOrigin(req){return req.headers.get('Origin')===new URL(req.url).origin&&req.headers.get('X-VQ-Request')==='1'&&!(req.headers.get('Sec-Fetch-Site')==='cross-site')}
export async function session(req,db){
 const token=(req.headers.get('Cookie')||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(COOKIE+'='))?.slice(COOKIE.length+1);
 if(!/^[a-f0-9]{64}$/.test(token||''))return null;
 return db.prepare('SELECT u.id,u.username,s.token_hash FROM quiz_sessions s JOIN quiz_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires_at>? AND u.active=1').bind(await digest(token),Date.now()).first();
}
export async function login(req,db){
 if(!sameOrigin(req))return json({error:'Zahtjev nije dozvoljen.'},403);
 if(!req.headers.get('Content-Type')?.startsWith('application/json'))return json({error:'Neispravan zahtjev.'},415);
 // Bound the stream before parsing; do not trust Content-Length.
 const reader=req.body?.getReader();let size=0;const chunks=[];
 if(!reader)return json({error:'Neispravan zahtjev.'},400);
 for(;;){const {done,value}=await reader.read();if(done)break;size+=value.length;if(size>1024){await reader.cancel();return json({error:'Zahtjev je prevelik.'},413)}chunks.push(value)}
 let body;try{body=JSON.parse(await new Blob(chunks).text())}catch{return json({error:'Neispravan zahtjev.'},400)}
 if(typeof body.username!=='string'||typeof body.password!=='string'||body.password.length>128)return json({error:'Korisničko ime ili lozinka nisu ispravni.'},401);
 const username=body.username.trim().toLowerCase();const now=Date.now();
 // A global fixed-size bucket bounds even unknown-user requests without storing IPs.
 const global=await db.prepare('UPDATE quiz_login_limit SET attempts=CASE WHEN window_start<? THEN 1 ELSE attempts+1 END,window_start=CASE WHEN window_start<? THEN ? ELSE window_start END WHERE id=1 AND (window_start<? OR attempts<100) RETURNING attempts').bind(now-60000,now-60000,now,now-60000).first();
 if(!global)return json({error:'Previše pokušaja. Sačekaj jednu minutu.'},429,{'Retry-After':'60'});
 if(!/^ucenik(?:0[1-9]|[1-6][0-9]|70)$/.test(username))return json({error:'Korisničko ime ili lozinka nisu ispravni.'},401);
 const user=await db.prepare('UPDATE quiz_users SET attempts=CASE WHEN window_start<? THEN 1 ELSE attempts+1 END,window_start=CASE WHEN window_start<? THEN ? ELSE window_start END WHERE username=? AND active=1 AND (window_start<? OR attempts<5) RETURNING id,username,salt,password_hash').bind(now-900000,now-900000,now,username,now-900000).first();
 if(!user)return json({error:'Prijava nije uspjela. Provjeri podatke ili pokušaj za 15 minuta.'},401);
 if(!equal(await passwordHash(body.password,user.salt),user.password_hash))return json({error:'Korisničko ime ili lozinka nisu ispravni.'},401);
 const token=randomHex(32);
 await db.batch([
  db.prepare('UPDATE quiz_users SET attempts=0,window_start=0 WHERE id=?').bind(user.id),
  db.prepare('INSERT INTO quiz_sessions(user_id,token_hash,expires_at) VALUES(?,?,?) ON CONFLICT(user_id) DO UPDATE SET token_hash=excluded.token_hash,expires_at=excluded.expires_at').bind(user.id,await digest(token),now+HOURS*3600000)
 ]);
 return json({ok:true,id:user.id,role:'student'},200,{'Set-Cookie':cookie(token)});
}
export async function logout(req,db){
 if(!sameOrigin(req))return json({error:'Zahtjev nije dozvoljen.'},403);
 const user=await session(req,db);
 if(user)await db.prepare('DELETE FROM quiz_sessions WHERE token_hash=?').bind(user.token_hash).run();
 return json({ok:true},200,{'Set-Cookie':cookie('',0)});
}

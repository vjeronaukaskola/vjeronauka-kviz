const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {DatabaseSync}=require('node:sqlite');
const root=path.resolve(__dirname,'..'),origin='https://quiz.example';
function database(){const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync(path.join(root,'server/schema.sql'),'utf8'));return {sql,prepare(query){let values=[];return {bind(...v){values=v;return this},async first(){return sql.prepare(query).get(...values)||null},async run(){return sql.prepare(query).run(...values)}}},async batch(statements){sql.exec('BEGIN');try{const out=[];for(const s of statements)out.push(await s.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}}}
async function setup(){const auth=await import('../server/auth.mjs'),DB=database();for(const id of [1,2])DB.sql.prepare('INSERT INTO quiz_users(id,username,salt,password_hash) VALUES(?,?,?,?)').run(id,'ucenik0'+id,'test-salt-'+id,await auth.passwordHash('test-password-'+id,'test-salt-'+id));return {auth,DB}}
const req=(p,body,token,headers={})=>new Request(origin+p,{method:body===undefined?'GET':'POST',headers:{Origin:origin,'Content-Type':'application/json','X-VQ-Request':'1',...(token?{Cookie:token}:{}),...headers},...(body===undefined?{}:{body:JSON.stringify(body)})});
const enter=(auth,DB,id=1)=>auth.login(req('/api/login',{username:'ucenik0'+id,password:'test-password-'+id}),DB);
test('Auth: prijava, HttpOnly sesija, izolacija i stvarna odjava',async()=>{
 const {auth,DB}=await setup();try{
 const r=await enter(auth,DB);assert.equal(r.status,200);const cookie=r.headers.get('set-cookie');assert.match(cookie,/Secure; HttpOnly; SameSite=Strict/);assert.match(cookie,/Max-Age=28800/);
 const who=await auth.session(req('/api/session',undefined,cookie),DB);assert.equal(who.id,1);assert.ok(!DB.sql.prepare('SELECT token_hash FROM quiz_sessions').get().token_hash.includes(cookie.split('=')[1].split(';')[0]));
 const out=await auth.logout(req('/api/logout',{},cookie),DB);assert.equal(out.status,200);assert.match(out.headers.get('set-cookie'),/Max-Age=0/);assert.equal(await auth.session(req('/',undefined,cookie),DB),null);
 }finally{DB.sql.close()}
});
test('Auth: CSRF, lozinka, veličina zahtjeva i ograničenje pokušaja',async()=>{
 const {auth,DB}=await setup();try{
 assert.equal((await auth.login(req('/api/login',{},null,{Origin:'https://other.example'}),DB)).status,403);
 assert.equal((await auth.login(req('/api/login',{password:'x'.repeat(2000)}),DB)).status,413);
 for(let i=0;i<5;i++)assert.equal((await auth.login(req('/api/login',{username:'ucenik01',password:'wrong'}),DB)).status,401);
 assert.equal((await enter(auth,DB)).status,401);assert.equal(DB.sql.prepare('SELECT count(*) AS n FROM quiz_sessions').get().n,0);
 DB.sql.exec('UPDATE quiz_users SET window_start=0');assert.equal((await enter(auth,DB)).status,200);
 DB.sql.exec('UPDATE quiz_login_limit SET attempts=100');assert.equal((await enter(auth,DB,2)).status,429);
 }finally{DB.sql.close()}
});
test('Auth: nova prijava opoziva staru; istek i neaktivan nalog odbijeni',async()=>{
 const {auth,DB}=await setup();try{
 const a=(await enter(auth,DB)).headers.get('set-cookie'),b=(await enter(auth,DB)).headers.get('set-cookie');
 assert.equal(await auth.session(req('/',undefined,a),DB),null);assert.equal((await auth.session(req('/',undefined,b),DB)).id,1);
 DB.sql.exec('UPDATE quiz_sessions SET expires_at=0');assert.equal(await auth.session(req('/',undefined,b),DB),null);
 const c=(await enter(auth,DB)).headers.get('set-cookie');DB.sql.exec('UPDATE quiz_users SET active=0 WHERE id=1');assert.equal(await auth.session(req('/',undefined,c),DB),null);
 assert.throws(()=>DB.sql.prepare('INSERT INTO quiz_users(id,username,salt,password_hash) VALUES(71,?,?,?)').run('ucenik71','salt','hash'));
 }finally{DB.sql.close()}
});
test('Auth Worker: sadržaj zaštićen, nema javne registracije i stari keš se povlači',async()=>{
 const {auth,DB}=await setup();const w=(await import('../server/auth-worker.mjs')).default;
 const env={DB,ASSETS:{async fetch(request){const p=new URL(request.url).pathname;return new Response(fs.readFileSync(path.join(root,p==='/'?'index.html':p.slice(1)),'utf8'))}}};
 try{
 const unauth=await w.fetch(req('/'),env);assert.match(await unauth.text(),/Prijava učenika/);
 assert.equal((await w.fetch(req('/data/lesson-34.js'),env)).status,401);
 assert.equal((await w.fetch(req('/api/register',{}),env)).status,404);
 const token=(await enter(auth,DB)).headers.get('set-cookie');
 const html=await w.fetch(req('/',undefined,token),env);assert.match(await html.text(),/name="vq-account" content="1"/);assert.equal(html.headers.get('cache-control'),'private, no-store');
 const code=await (await w.fetch(req('/js/app.js',undefined,token),env)).text();new vm.Script(code);assert.match(code,/if\(false&&\(location.protocol/);
 const sessionCode=await (await w.fetch(req('/js/session.js',undefined,token),env)).text();new vm.Script(sessionCode);assert.match(sessionCode,/account-/);
 const sw=await w.fetch(req('/sw.js'),env);assert.match(await sw.text(),/registration.unregister/);
 const loginCode=await (await w.fetch(req('/auth/login.js'),env)).text();new vm.Script(loginCode);
 }finally{DB.sql.close()}
});

test('Cloud progress: migration, identity, CAS, revoked sessions, validation and no-store',async()=>{
 const {auth,DB}=await setup(),w=(await import('../server/auth-worker.mjs')).default;
 const env={DB},data={version:2,lessons:{lesson:{answers:[1]}},mastery:{q:true},extra:{history:[]},last:{lessonId:'lesson',screen:'quiz'}};
 const put=(token,revision,value=data,headers={})=>new Request(origin+'/api/progress',{method:'PUT',headers:{Origin:origin,'X-VQ-Request':'1','Content-Type':'application/json',Cookie:token,...headers},body:JSON.stringify({revision,data:value})});
 try{
 DB.sql.exec('DROP TABLE quiz_progress');
 assert.equal((await w.fetch(req('/api/progress'),env)).status,401);
 const a=(await enter(auth,DB)).headers.get('set-cookie'),b=(await enter(auth,DB,2)).headers.get('set-cookie');
 assert.equal((await (await w.fetch(req('/api/progress',undefined,a),env)).json()).data,null);
 assert.equal((await w.fetch(put(a,9),env)).status,409);
 assert.equal((await w.fetch(put(a,0,data,{Origin:'https://evil.example'}),env)).status,403);
 assert.equal((await w.fetch(put(a,0,{version:2}),env)).status,400);
 assert.equal((await w.fetch(put(a,0,{...data,large:'x'.repeat(1500000)}),env)).status,413);
 const first=await w.fetch(put(a,0),env);assert.equal(first.status,200);assert.equal((await first.json()).revision,1);
 assert.equal((await (await w.fetch(req('/api/progress',undefined,b),env)).json()).data,null);
 const competing=await Promise.all([w.fetch(put(a,1,{...data,mastery:{q:false}}),env),w.fetch(put(a,1,{...data,mastery:{q:true,q2:true}}),env)]);assert.deepEqual(competing.map(r=>r.status).sort(),[200,409]);
 assert.equal((await w.fetch(put(a,0),env)).status,409);
 const fresh=(await enter(auth,DB)).headers.get('set-cookie');assert.equal((await w.fetch(put(a,2),env)).status,401);
 const get=await w.fetch(req('/api/progress',undefined,fresh),env);assert.equal(get.headers.get('cache-control'),'no-store');assert.equal((await get.json()).revision,2);
 // A session revoked between authentication and SQL cannot update data.
 const {progress}=await import('../server/progress.mjs');const user=await auth.session(req('/',undefined,fresh),DB);DB.sql.exec('DELETE FROM quiz_sessions');assert.equal((await progress(put(fresh,2),DB,user)).status,409);
 assert.equal(DB.sql.prepare('SELECT revision FROM quiz_progress WHERE user_id=1').get().revision,2);
 }finally{DB.sql.close()}
});

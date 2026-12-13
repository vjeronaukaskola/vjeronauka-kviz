const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {DatabaseSync}=require('node:sqlite');
const root=path.resolve(__dirname,'..'),origin='https://quiz.example';
function database(){const sql=new DatabaseSync(':memory:');sql.exec(fs.readFileSync(path.join(root,'server/schema.sql'),'utf8'));return {sql,prepare(query){let values=[];return {bind(...v){values=v;return this},async first(){return sql.prepare(query).get(...values)||null},async all(){return {results:sql.prepare(query).all(...values)}},async run(){return sql.prepare(query).run(...values)}}},async batch(statements){sql.exec('BEGIN');try{const out=[];for(const s of statements)out.push(await s.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}}}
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

test('2.1.1: teacher roles, 70 unchanged accounts, classes, assignments, CSV, audit and reset safety',async()=>{
 const {auth,DB}=await setup(),w=(await import('../server/auth-worker.mjs')).default;
 for(let id=3;id<=70;id++)DB.sql.prepare('INSERT INTO quiz_users(id,username,salt,password_hash) VALUES(?,?,?,?)').run(id,'ucenik'+String(id).padStart(2,'0'),'existing-salt-'+id,'existing-hash-'+id);
 const original=DB.sql.prepare('SELECT id,username,salt,password_hash,active FROM quiz_users ORDER BY id').all();
 const salt='a'.repeat(32),env={DB,TEACHER_CREDENTIAL:JSON.stringify({salt,hash:await auth.passwordHash('teacher-test-password-123',salt)})};
 const send=(p,body,token)=>w.fetch(req(p,body,token),env);
 try{
 const student=(await enter(auth,DB)).headers.get('set-cookie');
 assert.equal((await send('/api/admin/overview',undefined,student)).status,403);assert.equal((await send('/api/admin/student',{id:2,action:'active',active:false},student)).status,403);assert.equal(DB.sql.prepare('SELECT active FROM quiz_users WHERE id=2').get().active,1);assert.equal((await send('/js/teacher.js',undefined,student)).status,403);
 const login=await send('/api/teacher/login',{username:'nastavnik',password:'teacher-test-password-123'});assert.equal(login.status,200);const teacher=login.headers.get('set-cookie');assert.match(teacher,/__Host-vq-teacher=.*Secure; HttpOnly; SameSite=Strict/);
 const view=await (await send('/api/admin/overview',undefined,teacher)).json();assert.equal(view.users.length,70);assert.equal(view.lessons.length,34);assert.equal(view.role,'teacher');assert.ok(!JSON.stringify(view).includes('password_hash'));
 assert.deepEqual(DB.sql.prepare('SELECT id,username,salt,password_hash,active FROM quiz_users ORDER BY id').all(),original);
 assert.equal((await send('/api/progress',undefined,teacher)).status,401);
 assert.equal((await w.fetch(req('/api/admin/classes',{name:'VIII-1'},teacher,{Origin:'https://evil.example'}),env)).status,403);
 const group=await (await send('/api/admin/classes',{name:'VIII-1'},teacher)).json();assert.ok(group.id);
 assert.equal((await send('/api/admin/membership',{id:1,classId:group.id},teacher)).status,200);
 const task=await (await send('/api/admin/assignments',{title:'Ponovi lekciju',lessonId:view.lessons[0].id,kind:'cloze',classId:group.id},teacher)).json();assert.ok(task.id);
 assert.equal((await (await send('/api/assignments',undefined,student)).json()).items.length,1);
 const student2=(await enter(auth,DB,2)).headers.get('set-cookie');assert.equal((await (await send('/api/assignments',undefined,student2)).json()).items.length,0);
 const progress={version:2,lessons:{[view.lessons[0].id]:{answers:[1]}},mastery:{},extra:{history:[]}};
 const put=new Request(origin+'/api/progress',{method:'PUT',headers:{Origin:origin,'X-VQ-Request':'1','Content-Type':'application/json',Cookie:student},body:JSON.stringify({revision:0,data:progress})});assert.equal((await w.fetch(put,env)).status,200);
 const filtered=await (await send('/api/admin/results?student=1&class='+group.id+'&lesson='+view.lessons[0].id,undefined,teacher)).json();assert.equal(filtered.rows.length,1);assert.equal(filtered.rows[0].wrong,0);assert.equal(filtered.rows[0].unanswered,filtered.rows[0].total);
 const exportCSV=await send('/api/admin/results.csv?student=1&lesson='+view.lessons[0].id,undefined,teacher);assert.equal(exportCSV.status,200);assert.match(exportCSV.headers.get('content-type'),/text\/csv/);assert.match(await exportCSV.text(),/ucenik01/);
 assert.equal((await send('/api/admin/student',{id:1,action:'reset',confirm:'yes'},teacher)).status,400);
 assert.equal((await send('/api/admin/student',{id:1,action:'reset',confirm:'RESET ucenik01'},teacher)).status,200);
 assert.equal(DB.sql.prepare('SELECT count(*) AS n FROM quiz_reset_backups').get().n,1);assert.equal(await auth.session(req('/',undefined,student),DB),null);
 const fresh=(await enter(auth,DB)).headers.get('set-cookie'),reset=await (await send('/api/progress',undefined,fresh)).json();assert.equal(reset.resetEpoch,1);assert.deepEqual(reset.data.mastery,{});
 const stale=new Request(origin+'/api/progress',{method:'PUT',headers:{Origin:origin,'X-VQ-Request':'1','Content-Type':'application/json',Cookie:fresh},body:JSON.stringify({revision:reset.revision,resetEpoch:0,data:progress})});assert.equal((await w.fetch(stale,env)).status,409);
 assert.equal((await send('/api/admin/student',{id:2,action:'password',password:'new-strong-password-123'},teacher)).status,200);assert.equal(await auth.session(req('/',undefined,student2),DB),null);assert.equal((await enter(auth,DB,2)).status,401);
 assert.equal((await send('/api/login',{username:'ucenik02',password:'new-strong-password-123'})).status,200);
 assert.equal((await send('/api/admin/student',{id:2,action:'active',active:false},teacher)).status,200);assert.equal((await send('/api/login',{username:'ucenik02',password:'new-strong-password-123'})).status,401);
 assert.equal((await send('/api/admin/student',{id:2,action:'active',active:true},teacher)).status,200);
 const audit=await (await send('/api/admin/audit',undefined,teacher)).json();assert.ok(audit.items.some(a=>a.action==='student_reset'));assert.ok(audit.items.some(a=>a.action==='student_password'));assert.ok(!JSON.stringify(audit).includes('new-strong-password'));
 const otherEnv={...env,TEACHER_CREDENTIAL:JSON.stringify({salt,hash:'b'.repeat(64)})};assert.equal((await w.fetch(req('/api/admin/overview',undefined,teacher),otherEnv)).status,403);
 assert.equal((await send('/api/teacher/logout',{},teacher)).status,200);assert.equal((await send('/api/admin/overview',undefined,teacher)).status,403);
 }finally{DB.sql.close()}
});

test('2.1.1: teacher rate limit, missing secret, date filters, best result and CSV formula protection',async()=>{
 const {auth,DB}=await setup(),w=(await import('../server/auth-worker.mjs')).default;const salt='c'.repeat(32),env={DB,TEACHER_CREDENTIAL:JSON.stringify({salt,hash:await auth.passwordHash('strong-test-password',salt)})};
 try{
 assert.equal((await w.fetch(req('/api/teacher/login',{username:'nastavnik',password:'x'}),{DB})).status,503);
 for(let i=0;i<5;i++)assert.equal((await w.fetch(req('/api/teacher/login',{username:'nastavnik',password:'x'}),env)).status,401);
 assert.equal((await w.fetch(req('/api/teacher/login',{username:'nastavnik',password:'strong-test-password'}),env)).status,429);
 const {report,csv}=await import('../server/admin-api.mjs'),{catalog}=await import('../server/catalog.mjs'),l=catalog[0],time=Date.parse('2026-12-12T10:00:00Z');
 const data={mastery:{[l.questions[0]]:true,[l.questions[1]]:false},extra:{history:[{id:'1',lessonId:l.id,kind:'standard',total:l.questions.length,checked:l.questions.length,correct:10,date:'2026-12-12T10:00:00Z'}]}};
 const run=p=>report([{id:1,username:'ucenik01'}],[{user_id:1,payload:JSON.stringify(data),updated_at:time}],[],new URLSearchParams(p));
 const now=run({lesson:l.id,from:'2026-12-12T00:00:00Z',to:'2026-12-12T23:59:59Z'});assert.equal(now.rows[0].correct,1);assert.equal(now.rows[0].wrong,1);assert.equal(now.rows[0].unanswered,l.questions.length-2);assert.equal(now.rows[0].best,10);assert.equal(now.history.length,1);
 assert.equal(run({from:'2026-12-13'}).rows.length,0);assert.throws(()=>run({from:'bad'}));assert.match(csv([['=SUM(1,2)','+command','@x','normal']]),/"'=SUM/);
 }finally{DB.sql.close()}
});

test('2.1.1: switching roles on a shared browser revokes the previous role session',async()=>{
 const {auth,DB}=await setup(),w=(await import('../server/auth-worker.mjs')).default,salt='e'.repeat(32),env={DB,TEACHER_CREDENTIAL:JSON.stringify({salt,hash:await auth.passwordHash('teacher-test-password-123',salt)})};
 try{
 const student=(await enter(auth,DB)).headers.get('set-cookie');
 const teacherLogin=await w.fetch(req('/api/teacher/login',{username:'nastavnik',password:'teacher-test-password-123'},student),env);assert.equal(teacherLogin.status,200);const teacher=teacherLogin.headers.getSetCookie()[0];
 assert.equal(await auth.session(req('/',undefined,student),DB),null);assert.equal(teacherLogin.headers.getSetCookie().length,2);
 const studentLogin=await w.fetch(req('/api/login',{username:'ucenik01',password:'test-password-1'},teacher),env);assert.equal(studentLogin.status,200);assert.equal(studentLogin.headers.getSetCookie().length,2);
 assert.equal((await w.fetch(req('/api/admin/overview',undefined,teacher),env)).status,403);
 }finally{DB.sql.close()}
});
test('Assignments: server scoring, immutable attempts, isolation, review conflicts and resubmission',async()=>{
 const {auth,DB}=await setup(),w=(await import('../server/auth-worker.mjs')).default,{submissionData}=await import('../server/submission-data.mjs'),{gradeSnapshot}=await import('../server/submissions.mjs');
 const salt='f'.repeat(32),env={DB,TEACHER_CREDENTIAL:JSON.stringify({salt,hash:await auth.passwordHash('teacher-test-password-123',salt)})},send=(p,b,t)=>w.fetch(req(p,b,t),env),l=submissionData[0];
 try{
 const teacher=(await send('/api/teacher/login',{username:'nastavnik',password:'teacher-test-password-123'})).headers.getSetCookie()[0],student=(await enter(auth,DB)).headers.get('set-cookie'),other=(await enter(auth,DB,2)).headers.get('set-cookie');
 const task=await (await send('/api/admin/assignments',{title:'Test predaje',lessonId:l.id,kind:'quiz',userId:1},teacher)).json();assert.ok(task.id);
 const snapshot={answers:{[l.questions[0].id]:l.questions[0].correct}},body={assignmentId:task.id,expectedAttempt:0,snapshot};
 assert.equal((await send('/api/submissions',body,other)).status,403);
 assert.equal((await w.fetch(req('/api/submissions',body,student,{Origin:'https://evil.example'}),env)).status,403);
 assert.equal((await send('/api/admin/submissions',undefined,student)).status,403);
 const saved=await send('/api/submissions',body,student);assert.equal(saved.status,200);const id=(await saved.json()).id;assert.ok(id);
 let list=await (await send('/api/submissions?assignment='+task.id,undefined,student)).json();assert.equal(list.items[0].correct,1);assert.equal(list.items[0].answered,1);assert.equal(list.items[0].total,l.questions.length);
 assert.equal((await (await send('/api/submissions?assignment='+task.id,undefined,other)).json()).items.length,0);
 snapshot.answers={};assert.equal((await (await send('/api/submissions',body,student)).json()).id,id);
 const review={id,reviewVersion:0,status:'graded',grade:4,feedback:'Dobro urađeno'};
 assert.equal((await send('/api/admin/submissions',review,teacher)).status,200);
 assert.equal((await send('/api/admin/submissions',review,teacher)).status,409);
 assert.equal((await send('/api/admin/submissions',{...review,reviewVersion:1,status:'returned'},teacher)).status,200);
 assert.equal((await send('/api/submissions',body,student)).status,409);
 const second=await (await send('/api/submissions',{...body,expectedAttempt:1},student)).json();assert.notEqual(second.id,id);
 assert.equal((await send('/api/admin/submissions',{...review,reviewVersion:2},teacher)).status,409);
 list=await (await send('/api/submissions?assignment='+task.id,undefined,student)).json();assert.equal(list.items.length,2);assert.equal(list.items[0].correct,0);assert.equal(list.items[1].correct,1);
 assert.equal(DB.sql.prepare('SELECT count(*) n FROM quiz_progress').get().n,0);
 assert.equal(DB.sql.prepare("SELECT count(*) n FROM quiz_admin_audit WHERE action='submission_review'").get().n,2);
 await send('/api/admin/assignments',{action:'close',id:task.id},teacher);assert.equal((await send('/api/submissions',body,student)).status,409);
 for(const kind of ['practice','cloze']){const exercises=Object.fromEntries(l.exercises.map(e=>[e.id,{words:kind==='practice'?e.parts:e.gaps.map(i=>e.parts[i].replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu,''))}]));const full=gradeSnapshot({lesson_id:l.id,kind},{exercises});assert.equal(full.correct,full.total);for(const e of Object.values(exercises))e.revealed=true;assert.equal(gradeSnapshot({lesson_id:l.id,kind},{exercises}).correct,0)}
 }finally{DB.sql.close()}
});

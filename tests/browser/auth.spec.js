const {test,expect}=require('@playwright/test'),{spawn}=require('node:child_process'),path=require('node:path');
let server;
// Ephemeral local test certificate only; production uses Cloudflare HTTPS.
test.use({ignoreHTTPSErrors:true});
test.beforeAll(async()=>{server=spawn(process.execPath,[path.join(__dirname,'../auth-server.cjs')],{stdio:['ignore','pipe','pipe']});await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Auth test server timeout')),20000);server.stdout.on('data',d=>{if(String(d).includes('AUTH_TEST_READY')){clearTimeout(timer);resolve()}});server.once('exit',code=>{clearTimeout(timer);reject(Error('Auth server exit '+code))})});});
test.afterAll(()=>server?.kill());
test('Cloudflare prijava: lozinka, odjava, zaštita i zaseban napredak',async({page,context})=>{
 const base='https://127.0.0.1:8001';const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto(base);await expect(page.getByRole('heading',{name:'Prijava učenika',exact:true})).toBeVisible();
 expect((await context.request.get(base+'/data/lesson-34.js')).status()).toBe(401);
 async function login(user){await page.locator('#username').fill(user);await page.locator('#password').fill('test-only-password');const response=page.waitForResponse(r=>r.url()===base+'/api/login'&&r.request().method()==='POST');await page.locator('#submitLogin').click();expect((await response).status()).toBe(200);expect((await context.cookies()).some(c=>c.name==='__Host-vq-session'&&c.secure&&c.httpOnly)).toBe(true);await expect(page.locator('#dashboardStats')).toBeVisible()}
 await page.locator('#showPassword').click();await expect(page.locator('#password')).toHaveAttribute('type','text');await page.locator('#showPassword').click();
 await login('ucenik01');await page.locator('#resume').click();
 const correct=await page.evaluate(()=>quizQuestions()[state().position].correct);await page.locator('#options input[value="'+correct+'"]').check();await page.locator('#checkAnswer').click();
 await page.locator('#signOut').click();await expect(page.getByRole('heading',{name:'Prijava učenika',exact:true})).toBeVisible();
 expect((await context.request.get(base+'/data/lesson-34.js')).status()).toBe(401);
 await login('ucenik02');await expect(page.locator('#dashboardStats')).toContainText('0 / 1433');await page.locator('#signOut').click();
 await login('ucenik01');await expect(page.locator('#dashboardStats')).toContainText('1 / 1433');
 await page.setViewportSize({width:390,height:844});expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
 expect(errors).toEqual([]);
});

test('Cloud progress: stari lokalni rad, novi uređaj, nastavak, offline i izgubljen odgovor',async({browser})=>{
 const base='https://127.0.0.1:8001',a=await browser.newContext({ignoreHTTPSErrors:true}),b=await browser.newContext({ignoreHTTPSErrors:true});
 const p=await a.newPage(),q=await b.newPage(),errors=[];p.on('pageerror',e=>errors.push(e.message));q.on('pageerror',e=>errors.push(e.message));
 async function login(page,user){await page.goto(base+'/login');await page.locator('#username').fill(user);await page.locator('#password').fill('test-only-password');await page.locator('#submitLogin').click();await expect(page.locator('#dashboardStats')).toBeVisible();await expect(page.locator('#storageStatus')).toContainText('sačuvan na nalogu')}
 try{
 // Obtain a full supported snapshot, then emulate the old account-scoped store.
 await login(p,'ucenik04');await p.locator('#resume').click();
 await p.evaluate(()=>{Object.assign(state(),VQ.createAttempt(lesson(),'random'));state().position=3;state().answers[3]=quizQuestions()[3].correct;state().checked[3]=true;VQ.record(lesson(),state(),mastery,3);extra.solved[lesson().exercises[0].clozeId]=true;const ex=state().exerciseStates[0];ex.chosen.push(ex.bank.shift());const cl=currentCloze();cl.chosen[0]=0;cl.answers[0]=cl.choices[0];extra.history.push({id:'legacy-history',lessonId:lesson().id,kind:'standard',total:lesson().questions.length,checked:lesson().questions.length,correct:5,date:'2026-12-10T12:00:00Z'});return saveProgress()});
 const legacy=await p.evaluate(()=>payload());await expect(p.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 await p.locator('#signOut').click();await expect(p.locator('#username')).toBeVisible();
 await p.evaluate(v=>localStorage.setItem('vjeronauka-kviz-v2:account-3',JSON.stringify({...v,revision:'legacy'})),legacy);
 await login(p,'ucenik03');await expect(p.locator('#dashboardStats')).toContainText('1 / 1433');
 const remote=await (await a.request.get(base+'/api/progress')).json();expect(remote.data.mastery).toEqual(legacy.mastery);expect(remote.data.extra.solved).toEqual(legacy.extra.solved);
 // Completely separate browser storage, same account, no import/export.
 await login(q,'ucenik03');await expect(q.locator('#dashboardStats')).toContainText('1 / 1433');await q.locator('#resume').click();
 expect(await q.evaluate(()=>state().order)).toEqual(Object.values(legacy.lessons)[0].order);expect(await q.evaluate(()=>state().position)).toBe(3);expect(await q.evaluate(()=>state().exerciseStates)).toEqual(Object.values(legacy.lessons)[0].exerciseStates);expect(await q.evaluate(()=>state().clozeStates)).toEqual(Object.values(legacy.lessons)[0].clozeStates);expect(await q.evaluate(()=>extra.history)).toEqual(legacy.extra.history);
 await expect(q.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 await b.setOffline(true);await q.evaluate(()=>{state().position=4;state().answers[4]=quizQuestions()[4].correct;state().checked[4]=true;VQ.record(lesson(),state(),mastery,4);return saveProgress()});
 await expect(q.locator('#storageStatus')).toContainText('još nije prenesen');
 await b.setOffline(false);await expect(q.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 expect(Object.keys((await (await b.request.get(base+'/api/progress')).json()).data.mastery)).toHaveLength(2);
 // Server saves, connection drops before acknowledgement; retry must reconcile.
 let drop=true;await q.route('**/api/progress',async route=>{if(drop&&route.request().method()==='PUT'){drop=false;await route.fetch();await route.abort()}else await route.continue()});
 await q.evaluate(()=>{state().position=5;return saveProgress()});await expect(q.locator('#storageStatus')).toContainText('još nije prenesen');
 await q.evaluate(()=>VQC.flush());await expect(q.locator('#storageStatus')).toContainText('sačuvan na nalogu');await q.unroute('**/api/progress');
 await q.reload();await expect(q.locator('#dashboardStats')).toContainText('2 / 1433');await q.locator('#resume').click();expect(await q.evaluate(()=>state().position)).toBe(5);
 expect(errors).toEqual([]);
 }finally{await a.close();await b.close()}
});

test('Cloud progress: sukob ne prepisuje noviji rad i obje kopije ostaju',async({page,context})=>{
 const base='https://127.0.0.1:8001';await page.goto(base+'/login');await page.locator('#username').fill('ucenik04');await page.locator('#password').fill('test-only-password');await page.locator('#submitLogin').click();await expect(page.locator('#dashboardStats')).toBeVisible();await expect(page.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 const prior=await (await context.request.get(base+'/api/progress')).json();const newer=structuredClone(prior.data);newer.extra.board=true;
 expect((await context.request.put(base+'/api/progress',{headers:{Origin:base,'X-VQ-Request':'1'},data:{revision:prior.revision,data:newer}})).status()).toBe(200);
 await page.evaluate(()=>{extra.board=false;last={lessonId:lessons[1].id,screen:'quiz'};return saveProgress()});await expect(page.locator('#storageStatus')).toContainText('noviji napredak');
 expect((await (await context.request.get(base+'/api/progress')).json()).data.extra.board).toBe(true);await page.evaluate(()=>saveProgress());await expect(page.locator('#storageStatus')).toContainText('noviji napredak');
 page.on('dialog',d=>d.accept());await page.reload();await expect(page.getByRole('button',{name:/Nastavi napredak s naloga/})).toBeVisible();await page.getByRole('button',{name:/Nastavi napredak s naloga/}).click();await expect(page.locator('#dashboardStats')).toBeVisible();
 expect(await page.evaluate(()=>extra.board)).toBe(true);expect(await page.evaluate(()=>JSON.parse(localStorage.getItem('vjeronauka-kviz-v2:account-4:journal:cloud-local')).extra.board)).toBe(false);
});

test('2.1.1 nastavnik: odjeljenje, zadatak, CSV, šifra, deaktiviranje i reset bez vraćanja starog uređaja',async({browser})=>{
 const base='https://127.0.0.1:8001',tc=await browser.newContext({ignoreHTTPSErrors:true}),sc=await browser.newContext({ignoreHTTPSErrors:true}),t=await tc.newPage(),s=await sc.newPage();const errors=[];t.on('pageerror',e=>errors.push(e.message));s.on('pageerror',e=>errors.push(e.message));
 async function student(password='test-only-password'){await s.goto(base+'/login');await s.locator('#username').fill('ucenik02');await s.locator('#password').fill(password);await s.locator('#submitLogin').click();await expect(s.locator('#dashboardStats')).toBeVisible()}
 try{
 await t.goto(base+'/nastavnik');await expect(t.getByRole('heading',{name:'Prijava nastavnika'})).toBeVisible();await t.locator('#password').fill('teacher-browser-test-123');await t.locator('#submitLogin').click();await expect(t.getByRole('heading',{name:'Nastavnički panel'})).toBeVisible();await expect(t.locator('#students tr')).toHaveCount(70);
 await t.locator('#className').fill('VIII-1');await t.locator('#newClass button').click();await expect(t.locator('#filterClass')).toContainText('VIII-1');
 const row=t.locator('#students tr').filter({has:t.getByText('ucenik02',{exact:true})});await row.locator('select').selectOption({label:'VIII-1'});await expect(row.locator('select')).not.toHaveValue('');
 await t.locator('#assignmentTitle').fill('Dopuni prvu lekciju');await t.locator('#assignmentKind').selectOption('cloze');await t.locator('#assignmentTarget').selectOption({label:'Odjeljenje VIII-1'});await t.locator('#assignmentForm button').click();await expect(t.locator('#assignments')).toContainText('Dopuni prvu lekciju');
 await student();expect((await sc.request.get(base+'/api/admin/overview')).status()).toBe(403);await expect(s.locator('#storageStatus')).toContainText('sačuvan na nalogu');await s.getByRole('link',{name:/Dopuni prvu lekciju/}).click();await expect(s).toHaveURL(/zadatak=cloze/);await expect(s.locator('#dashboardStats')).toBeVisible();await s.locator('#resume').click();await expect(s.locator('#cloze')).toBeVisible();
 await s.evaluate(()=>{mastery[lessons[0].questions[0].id]=true;return saveProgress()});await expect(s.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 await t.locator('#filterStudent').selectOption('2');await t.locator('#filters button:not([type=button])').click();await expect(t.locator('#results tr')).toHaveCount(34);
 const download=t.waitForEvent('download');await t.locator('#export').click();expect((await download).suggestedFilename()).toBe('vjeronauka-rezultati.csv');
 await row.getByRole('button',{name:'Promijeni šifru'}).click();await t.locator('#newPassword').fill('a-new-test-password-123');await t.locator('#passwordForm button:not([type=button])').click();await expect(t.locator('#passwordDialog')).not.toBeVisible();
 await student('a-new-test-password-123');await expect(s.locator('#dashboardStats')).toContainText('1 / 1433');
 t.on('dialog',d=>d.accept());await row.getByRole('button',{name:'Deaktiviraj',exact:true}).click();await expect(row).toContainText('Neaktivan');expect((await sc.request.get(base+'/api/progress')).status()).toBe(401);await row.getByRole('button',{name:'Aktiviraj',exact:true}).click();await expect(row).toContainText('Aktivan');
 await row.getByRole('button',{name:'Resetuj napredak'}).click();await t.locator('#resetConfirm').fill('RESET ucenik02');await t.locator('#resetForm button:not([type=button])').click();await expect(t.locator('#resetDialog')).not.toBeVisible();
 await student('a-new-test-password-123');await expect(s.locator('#dashboardStats')).toContainText('0 / 1433');await expect(s.locator('#storageStatus')).toContainText('sačuvan na nalogu');
 await t.locator('#auditRefresh').click();await expect(t.locator('#audit')).toContainText('student_reset');await expect(t.locator('#audit')).toContainText('student_password');await expect(t.locator('#audit')).not.toContainText('a-new-test-password');
 await t.setViewportSize({width:390,height:844});expect(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 await t.locator('#teacherOut').click();await expect(t.getByRole('heading',{name:'Prijava nastavnika'})).toBeVisible();expect((await tc.request.get(base+'/api/admin/overview')).status()).toBe(403);
 }finally{await tc.close();await sc.close()}
});
test('Predaja zadatka na početku, ocjena, komentar i dorada',async({browser})=>{
 const base='https://127.0.0.1:8001',tc=await browser.newContext({ignoreHTTPSErrors:true}),sc=await browser.newContext({ignoreHTTPSErrors:true}),t=await tc.newPage(),s=await sc.newPage(),errors=[];
 t.on('pageerror',e=>errors.push(e.message));s.on('pageerror',e=>errors.push(e.message));s.on('dialog',d=>d.accept());
 try{
 await t.goto(base+'/nastavnik');await t.locator('#password').fill('teacher-browser-test-123');await t.locator('#submitLogin').click();await expect(t.locator('#students tr')).toHaveCount(70);
 await t.locator('#assignmentTitle').fill('Predaja za ocjenu');await t.locator('#assignmentTarget').selectOption({label:'ucenik05'});await t.locator('#assignmentForm button').click();await expect(t.locator('#assignments')).toContainText('Predaja za ocjenu');
 await s.goto(base+'/login');await s.locator('#username').fill('ucenik05');await s.locator('#password').fill('test-only-password');await s.locator('#submitLogin').click();await expect(s.locator('#teacherAssignments')).toContainText('Predaja za ocjenu');expect(await s.locator('#login').evaluate(e=>e.firstElementChild.id)).toBe('teacherAssignments');
 await s.getByRole('link',{name:/Predaja za ocjenu/}).click();await expect(s.locator('#submitAssignment')).toBeEnabled();await s.locator('#resume').click();const correct=await s.evaluate(()=>quizQuestions()[state().position].correct);await s.locator('#options input[value="'+correct+'"]').check();await s.locator('#submitAssignment').click();await expect(s.locator('#assignmentSubmission')).toContainText('Zadatak je predan');await expect(s.locator('#submitAssignment')).toBeDisabled();
 await t.locator('#submissionRefresh').click();await expect(t.locator('#submissions')).toContainText('1/');await t.locator('#submissions button').first().click();await t.locator('#reviewGrade').selectOption('4');await t.locator('#reviewFeedback').fill('Dobro, nastavi učiti.');await t.locator('#saveGrade').click();await expect(t.locator('#reviewDialog')).not.toBeVisible();
 await s.reload();await expect(s.locator('#assignmentSubmission')).toContainText('Ocjena: 4');await expect(s.locator('#assignmentSubmission')).toContainText('Dobro, nastavi učiti.');
 await t.locator('#submissions button').first().click();await t.locator('#returnSubmission').click();await expect(t.locator('#reviewDialog')).not.toBeVisible();await s.reload();await expect(s.locator('#submitAssignment')).toBeEnabled();await s.locator('#submitAssignment').click();await expect(s.locator('#assignmentSubmission')).toContainText('Predaja 2');
 await s.setViewportSize({width:390,height:844});expect(await s.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);expect(errors).toEqual([]);
 }finally{await tc.close();await sc.close()}
});

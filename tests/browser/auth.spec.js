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

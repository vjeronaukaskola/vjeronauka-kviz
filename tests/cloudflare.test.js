const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..');
const worker=()=>import('../server/worker.mjs').then(m=>m.default);
test('Cloudflare: DB provjera je samo čitanje i ne otkriva podatke',async()=>{
 const w=await worker();let sql;
 const r=await w.fetch(new Request('https://kviz.example/api/health'),{DB:{prepare(s){sql=s;return {first:async()=>({connected:1})}}}});
 assert.equal(sql,'SELECT 1 AS connected');assert.equal(r.status,200);assert.equal(r.headers.get('cache-control'),'no-store');
 assert.deepEqual(await r.json(),{status:'ok',database:'connected',authentication:'not_configured'});
});
test('Cloudflare: kvar ili nedostajuća baza ne otkrivaju interne greške',async()=>{
 const w=await worker();
 for(const env of [{},{DB:{prepare(){throw Error('secret database details')}}}]){
  const r=await w.fetch(new Request('https://kviz.example/api/health'),env);assert.equal(r.status,503);assert.ok(!(await r.text()).includes('secret'));
 }
});
test('Cloudflare: API metode i nepoznate rute ne vraćaju HTML',async()=>{
 const w=await worker();
 const post=await w.fetch(new Request('https://kviz.example/api/health',{method:'POST'}),{});assert.equal(post.status,405);assert.equal(post.headers.get('allow'),'GET');
 for(const url of ['/api','/api/login','/api/missing'])assert.equal((await w.fetch(new Request('https://kviz.example'+url),{})).status,404);
 let passed;const request=new Request('https://kviz.example/?lekcija=ibadet-u-odabranim-danima-i-nocima');
 const r=await w.fetch(request,{ASSETS:{fetch(req){passed=req;return new Response('quiz')}}});assert.equal(passed,request);assert.equal(await r.text(),'quiz');
});
test('Cloudflare: objavljuju se samo datoteke kviza, identične izvornim',()=>{
 execFileSync(process.execPath,[path.join(root,'scripts/build-cloudflare.cjs')]);
 const out=path.join(root,'.cloudflare-public');assert.deepEqual(fs.readdirSync(out).sort(),['css','data','index.html','js','sw.js']);
 for(const dir of ['css','data','js'])for(const f of fs.readdirSync(path.join(out,dir)))assert.deepEqual(fs.readFileSync(path.join(out,dir,f)),fs.readFileSync(path.join(root,dir,f)));
 assert.deepEqual(fs.readFileSync(path.join(out,'index.html')),fs.readFileSync(path.join(root,'index.html')));
 const config=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8'));
 assert.equal(config.main,'server/auth-worker.mjs');assert.equal(config.d1_databases[0].binding,'DB');assert.equal(config.assets.run_worker_first,true);
});

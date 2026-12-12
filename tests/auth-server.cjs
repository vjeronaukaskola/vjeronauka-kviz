// Local browser-test server only. Never shipped as an asset.
const https=require('node:https'),fs=require('node:fs'),path=require('node:path');
const {DatabaseSync}=require('node:sqlite');
const root=path.resolve(__dirname,'..'),sql=new DatabaseSync(':memory:');
sql.exec(fs.readFileSync(path.join(root,'server/schema.sql'),'utf8'));
const DB={prepare(query){let values=[];return {bind(...v){values=v;return this},async first(){return sql.prepare(query).get(...values)||null},async all(){return {results:sql.prepare(query).all(...values)}},async run(){return sql.prepare(query).run(...values)}}},async batch(stmts){sql.exec('BEGIN');try{for(const s of stmts)await s.run();sql.exec('COMMIT')}catch(e){sql.exec('ROLLBACK');throw e}}};
(async()=>{
 const {passwordHash}=await import('../server/auth.mjs'),worker=(await import('../server/auth-worker.mjs')).default;
 for(const id of Array.from({length:70},(_,i)=>i+1))sql.prepare('INSERT INTO quiz_users(id,username,salt,password_hash) VALUES(?,?,?,?)').run(id,'ucenik'+String(id).padStart(2,'0'),'browser-test',await passwordHash('test-only-password','browser-test'));
 const teacherSalt='d'.repeat(32),TEACHER_CREDENTIAL=JSON.stringify({salt:teacherSalt,hash:await passwordHash('teacher-browser-test-123',teacherSalt)});
 const ASSETS={async fetch(req){let p=new URL(req.url).pathname;if(p==='/')p='/index.html';const file=path.resolve(root,'.'+p);if(!file.startsWith(root+path.sep)||!fs.existsSync(file))return new Response('Not found',{status:404});return new Response(fs.readFileSync(file),{headers:{'Content-Type':p.endsWith('.css')?'text/css':p.endsWith('.js')?'application/javascript':'text/html'}})}};
 // Ephemeral test TLS material stays in memory and is never committed or exported.
 const certificate=await require('selfsigned').generate([{name:'commonName',value:'localhost'}],{days:1,keySize:2048,extensions:[{name:'subjectAltName',altNames:[{type:2,value:'localhost'},{type:7,ip:'127.0.0.1'}]}]});
 const tls={cert:certificate.cert,key:certificate.private};
 const server=https.createServer(tls,async(req,res)=>{try{const chunks=[];for await(const c of req)chunks.push(c);const request=new Request('https://127.0.0.1:8001'+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Buffer.concat(chunks)})});const r=await worker.fetch(request,{DB,ASSETS,TEACHER_CREDENTIAL});const headers=Object.fromEntries(r.headers);if(r.headers.getSetCookie().length)headers['set-cookie']=r.headers.getSetCookie();res.writeHead(r.status,headers);res.end(Buffer.from(await r.arrayBuffer()))}catch(e){res.writeHead(500).end('Test server failed')}});
 server.listen(8001,'127.0.0.1',()=>console.log('AUTH_TEST_READY'));
})();

// Run locally. The generated password and secret files must never be committed.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {passwordHash,randomHex} from '../server/auth.mjs';
const repo=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..'),dir=path.resolve(process.argv[2]||'');
if(!process.argv[2]||dir===repo||dir.startsWith(repo+path.sep))throw Error('Choose a private directory outside the repository.');
fs.mkdirSync(dir,{recursive:true});
const loginFile=path.join(dir,'nastavnik-pristup.txt'),secretFile=path.join(dir,'cloudflare-teacher-secret.json');
if(fs.existsSync(loginFile)||fs.existsSync(secretFile)){
 if(!fs.existsSync(loginFile)||!fs.existsSync(secretFile))throw Error('Incomplete private credentials; do not overwrite.');
 console.log('Existing private teacher files retained.');
}else{
 const password=randomHex(24),salt=randomHex(16),hash=await passwordHash(password,salt);
 fs.writeFileSync(loginFile,'Korisničko ime: nastavnik\nŠifra: '+password+'\n\nČuvajte privatno. Ne slati na GitHub niti učenicima.\n',{flag:'wx',mode:0o600});
 fs.writeFileSync(secretFile,JSON.stringify({TEACHER_CREDENTIAL:JSON.stringify({salt,hash})}),{flag:'wx',mode:0o600});
 console.log('Teacher credential files created privately; password was not printed.');
}

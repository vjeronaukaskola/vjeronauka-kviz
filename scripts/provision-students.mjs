// Run manually once. Never commit or publish generated credential/seed files.
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {passwordHash,randomHex} from '../server/auth.mjs';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.resolve(root,'../output/privatni-nalozi');
fs.mkdirSync(out,{recursive:true});
const csvPath=path.join(out,'ucenici-70.csv'),sqlPath=path.join(out,'uvoz-70-naloga.sql');
if(fs.existsSync(csvPath)||fs.existsSync(sqlPath))throw Error('Nalozi već postoje. Ne prepisujem lozinke.');
const sql=[fs.readFileSync(path.join(root,'server/schema.sql'),'utf8')];
const rows=['Ucenik;Korisnicko ime;Lozinka'];
for(let i=1;i<=70;i++){
 const username='ucenik'+String(i).padStart(2,'0'),password=randomHex(16),salt=randomHex(16);
 const hash=await passwordHash(password,salt);
 rows.push(`Učenik ${i};${username};${password}`);
 sql.push(`INSERT OR IGNORE INTO quiz_users(id,username,salt,password_hash) VALUES(${i},'${username}','${salt}','${hash}');`);
}
sql.push('SELECT count(*) AS broj_naloga FROM quiz_users;');
fs.writeFileSync(csvPath,'\uFEFF'+rows.join('\r\n')+'\r\n',{flag:'wx',mode:0o600});
fs.writeFileSync(sqlPath,sql.join('\n')+'\n',{flag:'wx',mode:0o600});
console.log('Pripremljeno 70 naloga u output/privatni-nalozi. Lozinke nisu ispisane niti poslane na server.');

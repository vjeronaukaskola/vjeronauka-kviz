"""Verify a private D1 SQL export without displaying credentials or results."""
import sys,sqlite3,json,hashlib,pathlib,datetime
p=pathlib.Path(sys.argv[1]);db=sqlite3.connect(':memory:')
db.executescript(p.read_text(encoding='utf-8-sig'))
assert db.execute('PRAGMA integrity_check').fetchone()[0]=='ok'
users=db.execute('SELECT id,username,salt,password_hash FROM quiz_users ORDER BY id').fetchall()
assert len(users)==70 and all(row[0]==i and row[1]==f'ucenik{i:02}' and row[2] and row[3] for i,row in enumerate(users,1)), 'Expected unchanged 70 student accounts'
progress=db.execute('SELECT count(*) FROM quiz_progress').fetchone()[0]
result={'backup':str(p.resolve()),'sha256':hashlib.sha256(p.read_bytes()).hexdigest(),'users':70,'progress_records':progress,'verified_at':datetime.datetime.now(datetime.timezone.utc).isoformat()}
p.with_suffix('.verified.json').write_text(json.dumps(result,indent=2),encoding='utf-8');print(json.dumps({'verified':True,'users':70,'progress_records':progress}))

// Additive schema: never rebuild quiz_users or change existing credentials.
export const adminStatements=[
 `CREATE TABLE IF NOT EXISTS quiz_teacher_limits(id INTEGER PRIMARY KEY CHECK(id=1),attempts INTEGER NOT NULL DEFAULT 0,window_start INTEGER NOT NULL DEFAULT 0)`,
 `INSERT OR IGNORE INTO quiz_teacher_limits(id) VALUES(1)`,
 `CREATE TABLE IF NOT EXISTS quiz_teacher_sessions(token_hash TEXT PRIMARY KEY,credential_version TEXT NOT NULL,expires_at INTEGER NOT NULL)`,
 `CREATE TABLE IF NOT EXISTS quiz_classes(id TEXT PRIMARY KEY,name TEXT NOT NULL UNIQUE,created_at INTEGER NOT NULL)`,
 `CREATE TABLE IF NOT EXISTS quiz_class_members(user_id INTEGER PRIMARY KEY REFERENCES quiz_users(id),class_id TEXT NOT NULL REFERENCES quiz_classes(id))`,
 `CREATE TABLE IF NOT EXISTS quiz_assignments(id TEXT PRIMARY KEY,title TEXT NOT NULL,lesson_id TEXT NOT NULL,kind TEXT NOT NULL CHECK(kind IN('quiz','practice','cloze')),user_id INTEGER REFERENCES quiz_users(id),class_id TEXT REFERENCES quiz_classes(id),due_at INTEGER,created_at INTEGER NOT NULL,active INTEGER NOT NULL DEFAULT 1,CHECK((user_id IS NULL)!=(class_id IS NULL)))`,
 `CREATE TABLE IF NOT EXISTS quiz_assignment_submissions(id TEXT PRIMARY KEY,assignment_id TEXT NOT NULL REFERENCES quiz_assignments(id),user_id INTEGER NOT NULL REFERENCES quiz_users(id),attempt INTEGER NOT NULL,snapshot TEXT NOT NULL,correct INTEGER NOT NULL,total INTEGER NOT NULL,answered INTEGER NOT NULL,submitted_at INTEGER NOT NULL,late INTEGER NOT NULL,status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN('submitted','graded','returned')),grade INTEGER CHECK(grade BETWEEN 1 AND 5),feedback TEXT NOT NULL DEFAULT '',reviewed_at INTEGER,review_version INTEGER NOT NULL DEFAULT 0,UNIQUE(assignment_id,user_id,attempt))`,
 `CREATE INDEX IF NOT EXISTS quiz_submission_owner ON quiz_assignment_submissions(assignment_id,user_id,attempt DESC)`,
 `CREATE TABLE IF NOT EXISTS quiz_admin_audit(id TEXT PRIMARY KEY,actor TEXT NOT NULL,action TEXT NOT NULL,target TEXT NOT NULL,detail TEXT NOT NULL,created_at INTEGER NOT NULL)`,
 `CREATE INDEX IF NOT EXISTS quiz_audit_date ON quiz_admin_audit(created_at)`,
 `CREATE TABLE IF NOT EXISTS quiz_student_control(user_id INTEGER PRIMARY KEY REFERENCES quiz_users(id),reset_epoch INTEGER NOT NULL DEFAULT 0,last_login INTEGER)`,
 `CREATE TABLE IF NOT EXISTS quiz_reset_backups(id TEXT PRIMARY KEY,user_id INTEGER NOT NULL,payload TEXT NOT NULL,revision INTEGER NOT NULL,created_at INTEGER NOT NULL)`,
 `CREATE TABLE IF NOT EXISTS quiz_lesson_activity(user_id INTEGER NOT NULL,lesson_id TEXT NOT NULL,updated_at INTEGER NOT NULL,PRIMARY KEY(user_id,lesson_id))`,
 `CREATE TRIGGER IF NOT EXISTS quiz_progress_activity_insert AFTER INSERT ON quiz_progress BEGIN INSERT INTO quiz_lesson_activity(user_id,lesson_id,updated_at) SELECT NEW.user_id,key,NEW.updated_at FROM json_each(NEW.payload,'$.lessons') WHERE true ON CONFLICT(user_id,lesson_id) DO UPDATE SET updated_at=excluded.updated_at; END`,
 `CREATE TRIGGER IF NOT EXISTS quiz_progress_activity_update AFTER UPDATE ON quiz_progress BEGIN INSERT INTO quiz_lesson_activity(user_id,lesson_id,updated_at) SELECT NEW.user_id,key,NEW.updated_at FROM json_each(NEW.payload,'$.lessons') WHERE json_extract(OLD.payload,'$.lessons.'||json_quote(key)) IS NOT value ON CONFLICT(user_id,lesson_id) DO UPDATE SET updated_at=excluded.updated_at; END`
];
const ready=new WeakMap();
export function ensureAdmin(db){if(!ready.has(db))ready.set(db,db.batch(adminStatements.map(s=>db.prepare(s))).catch(e=>{ready.delete(db);throw e}));return ready.get(db)}

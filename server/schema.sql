CREATE TABLE IF NOT EXISTS quiz_users (
  id INTEGER PRIMARY KEY CHECK (id BETWEEN 1 AND 70),
  username TEXT NOT NULL UNIQUE CHECK (username = printf('ucenik%02d', id)),
  salt TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0,1)),
  attempts INTEGER NOT NULL DEFAULT 0,
  window_start INTEGER NOT NULL DEFAULT 0
);
CREATE TABLE IF NOT EXISTS quiz_sessions (
  user_id INTEGER PRIMARY KEY REFERENCES quiz_users(id),
  token_hash TEXT NOT NULL UNIQUE,
  expires_at INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS quiz_login_limit (
  id INTEGER PRIMARY KEY CHECK (id = 1),
  attempts INTEGER NOT NULL DEFAULT 0,
  window_start INTEGER NOT NULL DEFAULT 0
);
INSERT OR IGNORE INTO quiz_login_limit(id) VALUES (1);

CREATE TABLE IF NOT EXISTS quiz_progress (
 user_id INTEGER PRIMARY KEY REFERENCES quiz_users(id),
 revision INTEGER NOT NULL, payload TEXT NOT NULL, updated_at INTEGER NOT NULL
);

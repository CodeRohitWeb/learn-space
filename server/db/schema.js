import Database from 'better-sqlite3'; import path from 'path'; const db = new Database(path.join(process.cwd(), 'learnspace.db')); db.exec("CREATE TABLE IF NOT EXISTS courses (id TEXT PRIMARY KEY, title TEXT);"); export default db;

// WAL mode

// Timestamp order

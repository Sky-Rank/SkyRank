import Database from 'better-sqlite3';

export const db = new Database('database.sqlite');

db.exec(`
  CREATE TABLE IF NOT EXISTS vaFlightRequests (
    id TEXT PRIMARY KEY,
    data TEXT NOT NULL,
    updatedAt TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
export function open(memory = false) {
  const directory = new URL("../.practice/", import.meta.url);
  if (!memory) mkdirSync(directory, { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(memory ? ":memory:" : new URL("local.sqlite", directory));
  db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000");
  if (!memory) db.exec("PRAGMA journal_mode=WAL");
  return db;
}
export function transaction(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    try {
      db.exec("ROLLBACK");
    } catch {
      // SQLite may already have rolled back. Keep the original failure.
    }
    throw error;
  }
}

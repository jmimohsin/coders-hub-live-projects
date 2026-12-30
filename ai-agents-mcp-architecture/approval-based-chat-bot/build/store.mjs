import { DatabaseSync } from "node:sqlite";
import { mkdirSync } from "node:fs";
export function open(memory = false) {
  if (!memory) mkdirSync(".practice", { recursive: true, mode: 0o700 });
  const db = new DatabaseSync(memory ? ":memory:" : ".practice/local.sqlite");
  db.exec("PRAGMA foreign_keys=ON; PRAGMA busy_timeout=3000");
  return db;
}
export function transaction(db, fn) {
  db.exec("BEGIN IMMEDIATE");
  try {
    const result = fn();
    db.exec("COMMIT");
    return result;
  } catch (error) {
    db.exec("ROLLBACK");
    throw error;
  }
}

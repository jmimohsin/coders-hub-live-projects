import { open, transaction } from "./store.mjs";
import { randomBytes } from "node:crypto";
export function registry(memory = false) {
  const db = open(memory);
  db.exec(
    "CREATE TABLE IF NOT EXISTS links(alias TEXT PRIMARY KEY,target TEXT NOT NULL, expires INTEGER NOT NULL,hits INTEGER DEFAULT 0)",
  );
  function create(target, alias = randomBytes(6).toString("hex"), ttl = 600, now = Date.now()) {
    if (!/^[a-zA-Z0-9_-]{1,40}$/.test(alias) || !Number.isInteger(ttl) || ttl < 1 || ttl > 86400)
      throw Error("Choose a simple alias and a lifetime from 1 to 86400 seconds");
    const url = new URL(target);
    if (url.protocol !== "https:" || url.username || url.password || url.href.length > 2048)
      throw Error("Use a public HTTPS URL without credentials");
    const result = db
      .prepare(
        "INSERT INTO links(alias,target,expires) VALUES(?,?,?) ON CONFLICT(alias) DO NOTHING",
      )
      .run(alias, url.href, now + ttl * 1000);
    if (!result.changes) throw Error("Alias taken");
    return alias;
  }
  function visit(alias, now = Date.now(), countHit = true) {
    return transaction(db, () => {
      const row = db.prepare("SELECT * FROM links WHERE alias=?").get(alias);
      if (!row) return { status: 404 };
      if (now >= row.expires) return { status: 410 };
      if (countHit) db.prepare("UPDATE links SET hits=hits+1 WHERE alias=?").run(alias);
      return { status: 302, location: row.target };
    });
  }
  return {
    create,
    visit,
    list: () => db.prepare("SELECT * FROM links ORDER BY alias").all(),
    close: () => db.close(),
  };
}

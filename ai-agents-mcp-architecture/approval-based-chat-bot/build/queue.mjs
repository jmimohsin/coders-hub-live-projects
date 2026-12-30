import { open, transaction } from "./store.mjs";
export function queue(memory = false) {
  const db = open(memory);
  db.exec(`CREATE TABLE IF NOT EXISTS drafts(
 id INTEGER PRIMARY KEY, recipient TEXT NOT NULL, body TEXT NOT NULL,
 revision INTEGER DEFAULT 1, approved INTEGER, sent INTEGER DEFAULT 0);
 CREATE TABLE IF NOT EXISTS inbox(
 id INTEGER PRIMARY KEY REFERENCES drafts, recipient TEXT NOT NULL, body TEXT NOT NULL);
 CREATE TABLE IF NOT EXISTS audit(id INTEGER, revision INTEGER, event TEXT);`);
  function log(id, event) {
    db.prepare("INSERT INTO audit SELECT id,revision,? FROM drafts WHERE id=?").run(event, id);
  }
  function draft(to, body, id) {
    if (!["support", "ops"].includes(to) || !body?.trim() || body.length > 280)
      throw Error("Choose support or ops and provide 1–280 characters");
    return transaction(db, () => {
      if (id === undefined)
        id = db
          .prepare("INSERT INTO drafts(recipient,body) VALUES(?,?)")
          .run(to, body).lastInsertRowid;
      else if (
        !db
          .prepare(
            "UPDATE drafts SET recipient=?,body=?,revision=revision+1,approved=NULL WHERE id=? AND sent=0",
          )
          .run(to, body, id).changes
      )
        throw Error("No editable draft");
      log(id, "draft");
      return db.prepare("SELECT * FROM drafts WHERE id=?").get(id);
    });
  }
  function approve(id, revision) {
    return transaction(db, () => {
      if (
        !db
          .prepare(
            "UPDATE drafts SET approved=revision WHERE id=? AND revision=? AND sent=0 AND approved IS NULL",
          )
          .run(id, revision).changes
      )
        throw Error("Review the current draft");
      log(id, "approved");
    });
  }
  function send(id) {
    return transaction(db, () => {
      if (
        !db.prepare("UPDATE drafts SET sent=1 WHERE id=? AND approved=revision AND sent=0").run(id)
          .changes
      )
        throw Error("Missing or spent approval");
      db.prepare("INSERT INTO inbox SELECT id,recipient,body FROM drafts WHERE id=?").run(id);
      log(id, "sent");
    });
  }
  return {
    draft,
    approve,
    send,
    list: () => db.prepare("SELECT * FROM drafts ORDER BY id").all(),
    inbox: () => db.prepare("SELECT * FROM inbox ORDER BY id").all(),
    audit: () => db.prepare("SELECT * FROM audit ORDER BY rowid").all(),
    close: () => db.close(),
  };
}

import { DatabaseSync } from "node:sqlite";
import { randomBytes, createHash } from "node:crypto";
import { run } from "../main.mjs";
const digest = (token) => createHash("sha256").update(token).digest("hex");
export function vault(file = ":memory:", clock = () => Math.floor(Date.now() / 1000)) {
  const db = new DatabaseSync(file);
  db.exec(
    "CREATE TABLE IF NOT EXISTS grants(id TEXT PRIMARY KEY, reader TEXT, expires INTEGER, content BLOB)",
  );
  async function issue(reader, bytes, seconds) {
    if (
      !/^[a-zA-Z0-9_-]{1,32}$/.test(reader ?? "") ||
      !Number.isSafeInteger(seconds) ||
      seconds <= 0 ||
      !bytes.length ||
      bytes.length > 1048576
    )
      throw Error("Use a reader ID, a positive lifetime and a file up to 1 MiB");
    const now = clock();
    const { seconds: ttl } = await run({
      reader,
      now,
      grant: { reader, key: "private/sample", expires: now + seconds },
    });
    const token = randomBytes(24).toString("hex");
    db.prepare("INSERT INTO grants VALUES(?,?,?,?)").run(digest(token), reader, now + ttl, bytes);
    return { token, ttl };
  }
  function redeem(reader, token) {
    const row = db
      .prepare("DELETE FROM grants WHERE id=? AND reader=? AND expires>? RETURNING content")
      .get(digest(token), reader, clock());
    if (!row) throw Error("Unavailable");
    return Buffer.from(row.content);
  }
  return {
    issue,
    redeem,
    revoke: (token) => db.prepare("DELETE FROM grants WHERE id=?").run(digest(token)).changes,
    purge: () => db.prepare("DELETE FROM grants WHERE expires<=?").run(clock()).changes,
    close: () => db.close(),
  };
}

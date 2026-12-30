import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { vault } from "./grants.mjs";
import { handler } from "./handler.mjs";
import { statSync } from "node:fs";
const [cmd = "demo", reader, value, seconds = "120"] = process.argv.slice(2);
const event = (sub, id) => ({
  requestContext: { authorizer: { jwt: { claims: { sub } } } },
  pathParameters: { id },
});
if (cmd !== "demo") mkdirSync(".practice", { recursive: true, mode: 0o700 });
const db = vault(cmd === "demo" ? undefined : ".practice/shares.sqlite");
try {
  db.purge();
  if (cmd === "demo") {
    const { token, ttl } = await db.issue("Ada", Buffer.from("Sample"), 600);
    console.log("Lifetime", ttl);
    for (const who of ["Sam", "Ada", "Ada"])
      console.log(who, handler(db, event(who, token)).statusCode);
  } else if (cmd === "share") {
    if (statSync(value).size > 1048576) throw Error("Use at most 1 MiB");
    const { token, ttl } = await db.issue(reader, readFileSync(value), Number(seconds));
    console.log("One-use grant for", ttl, "seconds:", token);
  } else if (cmd === "get") {
    const res = handler(db, event(reader, value));
    if (res.statusCode !== 200) throw Error("Unavailable");
    const path = ".practice/download-" + value + ".bin";
    writeFileSync(path, Buffer.from(res.body, "base64"), { flag: "wx" });
    console.log(path);
  } else if (cmd === "revoke") console.log("Revoked", db.revoke(reader));
  else throw Error("Use share, get or revoke");
} finally {
  db.close();
}

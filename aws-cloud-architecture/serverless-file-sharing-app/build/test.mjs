import test from "node:test";
import assert from "node:assert/strict";
import { vault } from "./grants.mjs";
import { handler } from "./handler.mjs";
test("wrong reader, byte fidelity and replay", async (t) => {
  const db = vault();
  t.after(db.close);
  const bytes = Buffer.from([0, 255, 127]),
    { token, ttl } = await db.issue("Ada", bytes, 600);
  assert.equal(ttl, 300);
  assert.equal(handler(db, {}).statusCode, 403);
  assert.throws(() => db.redeem("Sam", token));
  assert.deepEqual(db.redeem("Ada", token), bytes);
  assert.throws(() => db.redeem("Ada", token));
});
test("exclusive expiry and revocation", async (t) => {
  let now = 0;
  const db = vault(":memory:", () => now);
  t.after(db.close);
  const { token } = await db.issue("a", Buffer.from("hi"), 1);
  now = 1;
  assert.throws(() => db.redeem("a", token));
  assert.equal(db.purge(), 1);
  const next = await db.issue("a", Buffer.from("hi"), 5);
  assert.equal(db.revoke(next.token), 1);
  assert.throws(() => db.redeem("a", next.token));
  await assert.rejects(db.issue("a", Buffer.alloc(0), 10));
});

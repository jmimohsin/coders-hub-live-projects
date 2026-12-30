import test from "node:test";
import assert from "node:assert/strict";
import { queue } from "./queue.mjs";
test("both recipient and message edits invalidate consent", (t) => {
  const q = queue(true);
  t.after(q.close);
  const { id } = q.draft("support", "Ready");
  assert.throws(() => q.send(id));
  q.approve(id, 1);
  q.draft("ops", "Ready", id);
  assert.throws(() => q.approve(id, 1));
  assert.throws(() => q.send(id));
  q.approve(id, 2);
  q.draft("ops", "Updated", id);
  assert.throws(() => q.send(id));
  assert.equal(q.inbox().length, 0);
});
test("deliver only once and preserve evidence", (t) => {
  const q = queue(true);
  t.after(q.close);
  assert.throws(() => q.draft("unknown", "x"));
  assert.throws(() => q.draft("ops", " "));
  const draft = q.draft("support", "Ready");
  q.approve(draft.id, 1);
  q.send(draft.id);
  assert.throws(() => q.send(draft.id));
  assert.throws(() => q.draft("ops", "again", draft.id));
  assert.equal(q.inbox().length, 1);
  assert.equal(q.inbox()[0].recipient, "support");
  assert.deepEqual(
    q.audit().map((e) => e.event),
    ["draft", "approved", "sent"],
  );
});

import { open as openDatabase, transaction as runTransaction } from "./store.mjs";
test("automatic rollback preserves the original failure", () => {
  const db = openDatabase(true);
  const failure = new Error("original failure");
  try {
    assert.throws(
      () =>
        runTransaction(db, () => {
          db.exec("ROLLBACK");
          throw failure;
        }),
      (error) => error === failure,
    );
    assert.equal(
      runTransaction(db, () => 42),
      42,
    );
  } finally {
    db.close();
  }
});

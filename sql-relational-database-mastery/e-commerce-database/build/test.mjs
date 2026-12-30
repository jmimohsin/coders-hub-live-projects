import test from "node:test";
import assert from "node:assert/strict";
import { shop } from "./shop.mjs";
test("partial failure rolls back every line", (t) => {
  const db = shop(true);
  t.after(db.close);
  const initial = db.report();
  assert.throws(
    () =>
      db.checkout("x", [
        ["book", 1],
        ["pen", 20],
      ]),
    /Unavailable/,
  );
  assert.deepEqual(db.report(), initial);
  assert.throws(() => db.checkout("x", [["pen", 0]]));
  assert.throws(() => db.checkout("x", []));
});
test("merge duplicates, retry, reject conflicts and refund once", (t) => {
  const db = shop(true);
  t.after(db.close);
  const stock = db.report().stock;
  db.checkout("x", [
    ["book", 1],
    ["pen", 1],
    ["pen", 1],
  ]);
  assert.equal(db.report().net, 1500);
  assert.match(
    db.checkout("x", [
      ["pen", 2],
      ["book", 1],
    ]),
    /Replay/,
  );
  assert.throws(() => db.checkout("x", [["pen", 1]]), /conflict/);
  db.refund("x");
  assert.equal(db.report().net, 0);
  assert.throws(() => db.refund("x"), /No paid/);
  assert.deepEqual(db.report().stock, stock);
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

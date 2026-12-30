import test from "node:test";
import assert from "node:assert/strict";
import { extract } from "./extract.mjs";
import { warehouse } from "./warehouse.mjs";
const sample = extract('{"id":"a","amount":"2.1"}\ninvalid\n{"id":"b","amount":"0.009"}');
test("exact cents, rejects and replay", (t) => {
  const db = warehouse();
  t.after(db.close);
  assert.deepEqual(sample.records, [["a", 210]]);
  assert.deepEqual(
    sample.rejects.map((r) => r.line),
    [2, 3],
  );
  assert.equal(db.load(sample, true).orders, 0);
  assert.equal(db.load(sample, false).cents, 210);
  assert.equal(db.load(sample, false).orders, 1);
  assert.equal(db.load({ records: [["a", 0]], rejects: [] }, true).cents, 0);
});
test("database failure rolls back preceding writes", (t) => {
  const db = warehouse();
  t.after(db.close);
  assert.throws(() =>
    db.load(
      {
        records: [
          ["a", 120],
          ["b", -10],
        ],
        rejects: [],
      },
      true,
    ),
  );
  assert.equal(db.report().orders, 0);
});

test("boundary cases for automated-etl-pipeline", async (t) => {
  const parsed = extract('{"id":"x","amount":"0.01"}\r\n{"id":"y","amount":"-1"}');
  assert.deepEqual(parsed.records, [["x", 1]]);
  assert.equal(parsed.rejects[0].line, 2);
});

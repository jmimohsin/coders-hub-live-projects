import test from "node:test";
import assert from "node:assert/strict";
import { train } from "./model.mjs";
import { evaluate } from "./metrics.mjs";
test("learn a ranking and reject invalid features", () => {
  const low = { amount: 20, attempts: 1, label: 0 },
    high = { amount: 500, attempts: 6, label: 1 };
  const score = train([low, high]);
  assert.ok(score(high) > score(low));
  assert.throws(() => score({ ...low, amount: -5 }));
  assert.throws(() => train([low]));
});
test("threshold ties and asymmetric cost", () => {
  const rows = [
    { score: 0.5, label: 1 },
    { score: 0.7, label: 0 },
  ];
  const m = evaluate(rows, 0.5);
  assert.equal(m.tp, 1);
  assert.equal(m.cost, 1);
  assert.equal(m.precision, 0.5);
  assert.equal(evaluate(rows, 1).cost, 8);
  assert.equal(evaluate(rows, 1).precision, null);
  assert.throws(() => evaluate(rows, 1.01));
});

test("boundary cases for fraud-detection-model", async (t) => {
  assert.throws(() => evaluate([{ score: 0, label: 1 }], -0.1));
});

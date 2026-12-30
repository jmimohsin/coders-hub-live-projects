import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Refunds inflate revenue and the order count includes void records. Subtract refunds and count only selected orders.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), orders: [] });
assert.equal(check1.result, 0);
assert.deepEqual(check1.averageCents, null);
const check2 = await run({ ...structuredClone(base), ignoreRefunds: true });
assert.equal(check2.result, 4000);
const check3 = await run({ ...structuredClone(base), includeVoid: true });
assert.equal(check3.result, 4300);
const check4 = await run({ ...structuredClone(base), channel: "store" });
assert.equal(check4.result, 1500);
assert.deepEqual(check4.paidOrders, 1);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  channel: "web",
  orders: [
    ["web", "paid", 100, 99],
    ["store", "paid", 500, 0],
  ],
});
assert.deepEqual(boundaryCase.paidOrders, 1);
assert.deepEqual(boundaryCase.averageCents, 1);
assert.deepEqual(boundaryCase.result, 1);

import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · An exact budget hit goes unnoticed and a sent alert repeats. Restore the inclusive threshold and suppression.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), daily: [] });
assert.equal(check1.result, "No data");
const check2 = await run({ ...structuredClone(base), budget: 300, sent: true });
assert.equal(check2.result, "Suppressed");
const check3 = await run({ ...structuredClone(base), daily: [2, 5] });
assert.equal(check3.result, "Within budget");
assert.deepEqual(check3.spike, true);
assert.deepEqual(check3.forecast, 105);
const check4 = await run({ ...structuredClone(base), daily: [10, 20] });
assert.equal(check4.result, "Alert");
assert.deepEqual(check4.spike, false);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), daily: [20], sent: true });
assert.deepEqual(boundaryCase.forecast, 600);
assert.deepEqual(boundaryCase.result, "Suppressed");

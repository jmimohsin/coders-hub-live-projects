import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Contracts bill one month too long and annual plans count in full. Fix the end boundary and normalize the fee.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), month: 14 });
assert.equal(check1.result, 0);
const check2 = await run({ ...structuredClone(base), month: 4 });
assert.equal(check2.result, 10);
const check3 = await run({ ...structuredClone(base), month: 2, change: "Churn" });
assert.equal(check3.result, 10);
assert.deepEqual(check3.delta, -30);
assert.deepEqual(check3.active, 1);
const check4 = await run({ ...structuredClone(base), change: "Downgrade" });
assert.equal(check4.result, 15);
assert.deepEqual(check4.delta, -15);
const check5 = await run({ ...structuredClone(base), change: "Upgrade" });
assert.equal(check5.result, 60);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), contracts: [] });
assert.deepEqual(boundaryCase.result, 0);
assert.deepEqual(boundaryCase.active, 0);

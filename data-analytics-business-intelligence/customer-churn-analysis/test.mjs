import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · New members are missing on their start month and expired accounts linger. Repair both membership boundaries.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), month: 0 });
assert.equal(check1.result, "No cohort");
const check2 = await run({ ...structuredClone(base), month: 3 });
assert.equal(check2.result, "0%");
assert.deepEqual(check2.opening, 2);
const check3 = await run({ ...structuredClone(base), month: 2 });
assert.equal(check3.result, "50%");
assert.deepEqual(check3.retention, [2, 1, 1, 1]);
const check4 = await run({
  ...structuredClone(base),
  members: [
    [2, null],
    [1, 2],
  ],
});
assert.equal(check4.result, "0%");
assert.deepEqual(check4.opening, 1);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({ ...structuredClone(examples[0][1]), members: [] });
assert.deepEqual(boundaryCase.result, "No cohort");

assert.equal((await run({ members: [[3, null]], month: 2 })).result, "No cohort");

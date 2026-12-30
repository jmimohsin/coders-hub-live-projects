import assert from "node:assert/strict";
import { run, examples } from "./main.mjs";

for (const [name, input, expected] of examples) {
  const output = await run(structuredClone(input));
  assert.equal(output.result, expected, name);
  console.log(name, output);
}

// Regression case · Selling the last item and filling the last slot are both rejected. Restore both inclusive byte limits.
const base = examples[0][1];
const check1 = await run({ ...structuredClone(base), start: 0, deltas: [-1] });
assert.equal(check1.result, 0);
assert.deepEqual(check1.rejected, [-1]);
const check2 = await run({ ...structuredClone(base), start: 255, deltas: [1, -255] });
assert.equal(check2.result, 0);
assert.deepEqual(check2.accepted, [-255]);
const check3 = await run({ ...structuredClone(base), start: 0, deltas: [255] });
assert.equal(check3.result, 255);
const check4 = await run({ ...structuredClone(base), deltas: [] });
assert.equal(check4.result, 5);

// Check the boundary independently of the sample verdict.
const boundaryCase = await run({
  ...structuredClone(examples[0][1]),
  start: 0,
  deltas: [-1, 255, 1, -255],
});
assert.deepEqual(boundaryCase.accepted, [255, -255]);
assert.deepEqual(boundaryCase.rejected, [-1, 1]);
assert.deepEqual(boundaryCase.result, 0);
